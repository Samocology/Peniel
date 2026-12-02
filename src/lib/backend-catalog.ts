import { type BusinessType, type Product, type StoreLayout, type Vendor } from "./data";

type JsonRecord = Record<string, unknown>;

// Neutral structural fallback for real (database) vendors. It must never carry
// demo branding (logo/cover/theme/name) into a production vendor record.
const NEUTRAL_THEME: Vendor["theme"] = {
  bg: "#ffffff",
  ink: "#111827",
  accent: "#14532d",
  accentInk: "#ffffff",
  soft: "#f0fdf4",
  line: "rgba(0,0,0,0.1)",
  radius: "0.75rem",
  heading: "var(--font-display)",
};

function neutralVendor(slug: string): Vendor {
  return {
    slug,
    name: "",
    tagline: "",
    about: "",
    type: "restaurant",
    categorySlug: "",
    categoryLabel: "",
    layout: "grid",
    cover: "",
    monogram: "",
    verified: false,
    featured: false,
    rating: 0,
    reviews: 0,
    orders: "New on Peniel",
    location: "",
    hours: "",
    delivery: "",
    phone: "",
    email: "",
    fulfilment: "order",
    status: "active",
    theme: NEUTRAL_THEME,
    groups: [],
    products: [],
  };
}

const businessTypes: BusinessType[] = [
  "restaurant",
  "fresh-food",
  "beauty",
  "fashion",
  "bakery",
  "hotel",
  "electronics",
];

const layouts: StoreLayout[] = [
  "cinematic",
  "builder",
  "editorial",
  "gallery",
  "playful",
  "reservation",
  "grid",
];

const R2_PUBLIC_URL = (
  import.meta.env["VITE_R2_PUBLIC_MEDIA_URL"] ??
  "https://pub-d473c936045541be8e8ec4972efdf0ea.r2.dev"
).replace(/\/+$/, "");

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function firstRelation(value: unknown): JsonRecord | undefined {
  if (Array.isArray(value)) {
    const first = value[0];
    return isRecord(first) ? first : undefined;
  }

  return isRecord(value) ? value : undefined;
}

function getString(record: JsonRecord | undefined, ...keys: string[]): string | undefined {
  if (!record) return undefined;

  for (const key of keys) {
    const value = record[key];

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return undefined;
}

function buildR2Url(objectKey: string | undefined): string | undefined {
  if (!objectKey || typeof objectKey !== "string") return undefined;

  const key = objectKey.trim().replace(/^\/+/, "");
  if (!key) return undefined;

  return `${R2_PUBLIC_URL}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

function extractTheme(storefront: JsonRecord | undefined): Partial<Vendor["theme"]> | undefined {
  if (!storefront) return undefined;

  const rawTheme = storefront["theme"];

  if (!isRecord(rawTheme)) return undefined;

  const theme: Record<string, unknown> = rawTheme;

  return {
    ...(typeof theme["bg"] === "string" ? { bg: theme["bg"] } : {}),
    ...(typeof theme["ink"] === "string" ? { ink: theme["ink"] } : {}),
    ...(typeof theme["accent"] === "string" ? { accent: theme["accent"] } : {}),
    ...(typeof theme["accentInk"] === "string" ? { accentInk: theme["accentInk"] } : {}),
    ...(typeof theme["soft"] === "string" ? { soft: theme["soft"] } : {}),
    ...(typeof theme["line"] === "string" ? { line: theme["line"] } : {}),
    ...(typeof theme["radius"] === "string" ? { radius: theme["radius"] } : {}),
    ...(typeof theme["heading"] === "string" ? { heading: theme["heading"] } : {}),
  };
}

function mapProduct(value: unknown): Product | null {
  if (!isRecord(value)) return null;

  const {
    id,
    name,
    description,
    group_name: groupName,
    price_minor: priceMinor,
    attributes,
  } = value;

  if (
    typeof id !== "string" ||
    typeof name !== "string" ||
    typeof description !== "string" ||
    typeof groupName !== "string" ||
    typeof priceMinor !== "number" ||
    !Number.isSafeInteger(priceMinor) ||
    priceMinor < 0
  ) {
    return null;
  }

  const meta =
    isRecord(attributes) && typeof attributes["meta"] === "string" ? attributes["meta"] : undefined;
  const sizes =
    isRecord(attributes) && Array.isArray(attributes["sizes"])
      ? attributes["sizes"].filter(
          (size): size is string => typeof size === "string" && size.trim().length > 0,
        )
      : [];
  const rawColors = isRecord(attributes)
    ? (attributes["colors"] ?? attributes["colours"])
    : undefined;
  const colors = Array.isArray(rawColors)
    ? rawColors.filter(
        (color): color is string => typeof color === "string" && color.trim().length > 0,
      )
    : [];

  // Extract product images from attributes (primary image plus saved gallery).
  const productImages: string[] = [];
  if (isRecord(attributes)) {
    const imageKey =
      typeof attributes["image_object_key"] === "string"
        ? attributes["image_object_key"]
        : undefined;
    const imageUrl =
      typeof attributes["image_url"] === "string" ? attributes["image_url"] : undefined;
    if (imageKey) {
      const image = buildR2Url(imageKey);
      if (image) productImages.push(image);
    } else if (imageUrl) {
      productImages.push(imageUrl);
    }
    const galleryKeys = Array.isArray(attributes["gallery_object_keys"])
      ? attributes["gallery_object_keys"].filter((key): key is string => typeof key === "string")
      : [];
    productImages.push(
      ...galleryKeys.map(buildR2Url).filter((image): image is string => Boolean(image)),
    );
  }

  return {
    id,
    name,
    desc: description,
    price: priceMinor / 100,
    group: groupName,
    ...(meta ? { meta } : {}),
    ...(sizes.length ? { sizes } : {}),
    ...(colors.length ? { colors } : {}),
    ...(productImages.length ? { images: [...new Set(productImages)] } : {}),
  };
}

export function mapBackendVendor(value: unknown): Vendor | null {
  if (!isRecord(value)) return null;

  const slug = getString(value, "slug");
  if (!slug) return null;

  // Preserve the real backend vendor ID for vendor-scoped review APIs.
  const id = getString(value, "id");

  // Neutral structural fallback for fields not supplied by the backend.
  // Never uses demo branding for a real vendor.
  const fallback = neutralVendor(slug);

  const name = getString(value, "name") ?? fallback.name;

  const typeValue = value["business_type"];
  const businessType = businessTypes.includes(typeValue as BusinessType)
    ? (typeValue as BusinessType)
    : fallback.type;

  const fulfilmentValue = value["fulfilment"];
  const fulfilment =
    fulfilmentValue === "booking" ||
    fulfilmentValue === "reservation" ||
    fulfilmentValue === "order"
      ? fulfilmentValue
      : fallback.fulfilment;

  const storefront = firstRelation(value["storefronts"]);

  // Support both database and API naming conventions.
  const templateId = getString(storefront, "template_id", "templateId", "layout");

  const layoutValue = getString(storefront, "layout", "template_id", "templateId");

  const layout = layouts.includes(layoutValue as StoreLayout)
    ? (layoutValue as StoreLayout)
    : fallback.layout;

  const logoKey = getString(storefront, "logo_object_key", "logoObjectKey");

  // Also check vendor root for direct logo fields
  const rootLogoKey = getString(
    value,
    "logo_object_key",
    "logoObjectKey",
    "logo_url",
    "logoUrl",
    "logo",
  );
  const coverKey = getString(storefront, "cover_object_key", "coverObjectKey");

  const logoUrl = buildR2Url(logoKey) ?? buildR2Url(rootLogoKey);
  const coverUrl = buildR2Url(coverKey);

  const theme = extractTheme(storefront);

  const products = Array.isArray(value["products"])
    ? value["products"].map(mapProduct).filter((product): product is Product => product !== null)
    : [];

  const category = firstRelation(value["categories"]);

  const description = typeof value["description"] === "string" ? value["description"] : "";

  const monogram = name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return {
    ...fallback,

    // Preserve the real backend vendor ID for vendor-scoped review APIs.
    ...(id ? { id } : {}),
    slug,
    name,

    tagline: description.split(/[.!?]/, 1)[0]?.trim() || "",

    about: description || "",

    type: businessType,

    categorySlug: getString(category, "slug") ?? fallback.categorySlug,

    categoryLabel: getString(category, "name") ?? fallback.categoryLabel,

    layout,

    // No demo logo or cover should be shown for a different vendor.
    ...(logoUrl ? { logo: logoUrl } : {}),
    cover: coverUrl ?? "",

    ...(logoKey ? { logo_object_key: logoKey } : {}),
    ...(coverKey ? { cover_object_key: coverKey } : {}),

    monogram,

    theme: theme ? { ...fallback.theme, ...theme } : fallback.theme,

    ...(theme ? { themeCustomizations: theme } : {}),

    published:
      typeof storefront?.["published_at"] === "string" &&
      String(storefront["published_at"]).trim().length > 0,

    verified: false,
    featured: false,
    rating:
      typeof value["rating_avg"] === "number" && Number.isFinite(value["rating_avg"])
        ? value["rating_avg"]
        : 0,
    reviews:
      typeof value["rating_count"] === "number" &&
      Number.isInteger(value["rating_count"]) &&
      value["rating_count"] >= 0
        ? value["rating_count"]
        : 0,
    orders: "New on Peniel",

    location: getString(value, "location") ?? "",

    phone: getString(value, "phone") ?? "",

    fulfilment,

    groups: [...new Set(products.map((product) => product.group))],

    products,

    // Keep the selected template available to storefront consumers.
    ...(templateId ? { templateId } : {}),
  };
}

export async function fetchBackendVendors(search: Record<string, string> = {}): Promise<Vendor[]> {
  const query = new URLSearchParams(search);
  const queryString = query.toString();

  const response = await fetch(`/api/vendors${queryString ? `?${queryString}` : ""}`, {
    credentials: "same-origin",
    cache: "no-store",
  });

  const result: unknown = await response.json();

  if (
    !response.ok ||
    !isRecord(result) ||
    result["ok"] !== true ||
    !Array.isArray(result["data"])
  ) {
    const message =
      isRecord(result) && typeof result["error"] === "string"
        ? result["error"]
        : "Could not load marketplace data.";

    throw new Error(message);
  }

  return result["data"].map(mapBackendVendor).filter((vendor): vendor is Vendor => vendor !== null);
}

export async function fetchBackendVendor(slug: string): Promise<Vendor | null> {
  const matching = await fetchBackendVendors({ slug });

  return matching.find((vendor) => vendor.slug === slug) ?? null;
}
