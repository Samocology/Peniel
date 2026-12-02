/**
 * Pure storefront mapping / resolution helpers.
 *
 * This module is intentionally free of runtime dependencies on the demo
 * catalogue (`data.ts`) and the template catalogue (`templates.ts`) so it can
 * be unit-tested under `node --test`. Types are imported with `import type`
 * and are erased at compile time.
 */

import type { Product, StoreLayout, Vendor } from "./data";

export type StorefrontStatus = "ready" | "unpublished" | "not_found" | "service_error";

export const SIGNATURE_LAYOUTS: StoreLayout[] = [
  "cinematic",
  "builder",
  "editorial",
  "gallery",
  "playful",
  "reservation",
  "grid",
];

/** Stable vendor-specific choice for fallback storefront variants. */
export function stableVariantIndex(value: string, count: number): number {
  if (!Number.isInteger(count) || count < 1) return 0;
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % count;
}

const BUSINESS_TYPES = [
  "restaurant",
  "fresh-food",
  "beauty",
  "fashion",
  "bakery",
  "hotel",
  "electronics",
] as const;

// Neutral structural fallback for real (database) vendors. It must never carry
// demo branding (logo/cover/theme/name) into a production storefront.
export const NEUTRAL_THEME: Vendor["theme"] = {
  bg: "#ffffff",
  ink: "#111827",
  accent: "#14532d",
  accentInk: "#ffffff",
  soft: "#f0fdf4",
  line: "rgba(0,0,0,0.1)",
  radius: "0.75rem",
  heading: "var(--font-display)",
};

const DEFAULT_R2_BASE = "https://pub-d473c936045541be8e8ec4972efdf0ea.r2.dev";

export function resolveR2BaseUrl(): string {
  const env = (import.meta as { env?: Record<string, string | undefined> }).env;
  return (env?.["VITE_R2_PUBLIC_MEDIA_URL"] ?? DEFAULT_R2_BASE).replace(/\/+$/, "");
}

export function buildR2Url(
  objectKey: string | undefined,
  base: string = resolveR2BaseUrl(),
): string | undefined {
  if (!objectKey || typeof objectKey !== "string") return undefined;
  const key = objectKey.trim().replace(/^\/+/, "");
  if (!key) return undefined;
  return `${base}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Extract only the theme keys actually present in the DB storefront record. */
export function extractTheme(
  storefront: Record<string, unknown> | undefined,
): Partial<Vendor["theme"]> | undefined {
  if (!isRecord(storefront) || !isRecord(storefront["theme"])) return undefined;
  const theme = storefront["theme"];
  const out: Partial<Vendor["theme"]> = {};
  const keys: (keyof Vendor["theme"])[] = [
    "bg",
    "ink",
    "accent",
    "accentInk",
    "soft",
    "line",
    "radius",
    "heading",
  ];
  for (const key of keys) {
    const value = theme[key];
    if (typeof value === "string" && value.trim()) out[key] = value;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

/** A storefront is publicly published only with a valid publication timestamp. */
export function isStorefrontPublished(publishedAt: unknown): boolean {
  return typeof publishedAt === "string" && publishedAt.trim().length > 0;
}

/**
 * Resolve the effective storefront theme: template defaults first, then the
 * vendor's saved DB customizations on top (DB wins). Neutral fallback values
 * never override a template default when no customization exists.
 */
export function resolveStorefrontTheme(
  templateTheme: Vendor["theme"],
  customizations: Partial<Vendor["theme"]> | undefined,
): Vendor["theme"] {
  if (!customizations) return { ...templateTheme };
  return {
    bg: customizations.bg ?? templateTheme.bg,
    ink: customizations.ink ?? templateTheme.ink,
    accent: customizations.accent ?? templateTheme.accent,
    accentInk: customizations.accentInk ?? templateTheme.accentInk,
    soft: customizations.soft ?? templateTheme.soft,
    line: customizations.line ?? templateTheme.line,
    radius: customizations.radius ?? templateTheme.radius,
    heading: customizations.heading ?? templateTheme.heading,
  };
}

export function mapBackendVendorForLoader(value: Record<string, unknown>): Vendor {
  const id = typeof value["id"] === "string" ? value["id"] : undefined;
  const slug = typeof value["slug"] === "string" ? value["slug"] : "";

  const typeValue = value["business_type"];
  const businessType = (BUSINESS_TYPES as readonly unknown[]).includes(typeValue)
    ? (typeValue as Vendor["type"])
    : "restaurant";

  const fulfilmentValue = value["fulfilment"];
  const fulfilment =
    fulfilmentValue === "booking" ||
    fulfilmentValue === "reservation" ||
    fulfilmentValue === "order"
      ? fulfilmentValue
      : "order";

  const rawStorefront = value["storefronts"];
  const storefront = Array.isArray(rawStorefront)
    ? rawStorefront[0]
    : isRecord(rawStorefront)
      ? rawStorefront
      : undefined;

  const layoutValue =
    isRecord(storefront) && typeof storefront["layout"] === "string"
      ? storefront["layout"]
      : undefined;
  const layout = (SIGNATURE_LAYOUTS as readonly unknown[]).includes(layoutValue)
    ? (layoutValue as StoreLayout)
    : "grid";

  const templateIdValue = isRecord(storefront)
    ? (storefront["template_id"] ?? storefront["templateId"])
    : undefined;
  const templateId =
    typeof templateIdValue === "string" && templateIdValue.trim()
      ? templateIdValue.trim()
      : undefined;

  const published = isStorefrontPublished(
    isRecord(storefront) ? storefront["published_at"] : undefined,
  );

  const deliverySettings = isRecord(storefront) ? storefront["delivery_settings"] : undefined;
  const paused = isRecord(deliverySettings) && deliverySettings["paused"] === true;
  const acceptingOrders = !(
    isRecord(deliverySettings) && deliverySettings["acceptingOrders"] === false
  );
  const acceptingBookings = !(
    isRecord(deliverySettings) && deliverySettings["acceptingBookings"] === false
  );
  const deliveryText =
    isRecord(deliverySettings) && typeof deliverySettings["delivery"] === "string"
      ? deliverySettings["delivery"]
      : "";

  const coverUrl = buildR2Url(
    isRecord(storefront) && typeof storefront["cover_object_key"] === "string"
      ? storefront["cover_object_key"]
      : undefined,
  );
  const logoUrl = buildR2Url(
    isRecord(storefront) && typeof storefront["logo_object_key"] === "string"
      ? storefront["logo_object_key"]
      : undefined,
  );
  const themeCustomizations = extractTheme(storefront);

  const openingHours = isRecord(storefront) ? storefront["opening_hours"] : undefined;
  const hours =
    typeof openingHours === "string"
      ? openingHours
      : isRecord(openingHours) && typeof openingHours["text"] === "string"
        ? openingHours["text"]
        : typeof value["hours"] === "string"
          ? value["hours"]
          : "";

  const products: Product[] = Array.isArray(value["products"])
    ? value["products"]
        .map((p) => {
          if (!isRecord(p)) return null;
          const attributes = isRecord(p["attributes"]) ? p["attributes"] : undefined;
          const meta = typeof attributes?.["meta"] === "string" ? attributes["meta"] : undefined;
          const imageKey =
            typeof attributes?.["image_object_key"] === "string"
              ? attributes["image_object_key"]
              : undefined;
          const imageUrl =
            typeof attributes?.["image_url"] === "string" ? attributes["image_url"] : undefined;
          const galleryKeys = Array.isArray(attributes?.["gallery_object_keys"])
            ? attributes["gallery_object_keys"].filter(
                (key): key is string => typeof key === "string",
              )
            : [];
          const sizes = Array.isArray(attributes?.["sizes"])
            ? attributes["sizes"].filter(
                (size): size is string => typeof size === "string" && size.trim().length > 0,
              )
            : [];
          const colorsRaw = attributes?.["colors"] ?? attributes?.["colours"];
          const colors = Array.isArray(colorsRaw)
            ? colorsRaw.filter(
                (color): color is string => typeof color === "string" && color.trim().length > 0,
              )
            : [];
          const productImages = [
            ...(imageKey ? [buildR2Url(imageKey)] : imageUrl ? [imageUrl] : []),
            ...galleryKeys.map((key) => buildR2Url(key)),
          ].filter((image): image is string => Boolean(image));
          const id = typeof p["id"] === "string" ? p["id"] : "";
          const name = typeof p["name"] === "string" ? p["name"] : "";
          if (!id || !name) return null;
          return {
            id,
            name,
            desc: typeof p["description"] === "string" ? p["description"] : "",
            price: typeof p["price_minor"] === "number" ? p["price_minor"] / 100 : 0,
            group: typeof p["group_name"] === "string" ? p["group_name"] : "General",
            ...(meta ? { meta } : {}),
            ...(productImages.length ? { images: [...new Set(productImages)] } : {}),
            ...(sizes.length ? { sizes } : {}),
            ...(colors.length ? { colors } : {}),
          } satisfies Product;
        })
        .filter((p): p is Product => p !== null)
    : [];

  const category = Array.isArray(value["categories"]) ? value["categories"][0] : undefined;
  const description = typeof value["description"] === "string" ? value["description"] : "";
  const name = typeof value["name"] === "string" ? value["name"] : "";
  const monogram = name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const effectiveTheme = themeCustomizations
    ? resolveStorefrontTheme(NEUTRAL_THEME, themeCustomizations)
    : NEUTRAL_THEME;
  const rating =
    typeof value["rating_avg"] === "number" && Number.isFinite(value["rating_avg"])
      ? value["rating_avg"]
      : 0;
  const reviewCount =
    typeof value["rating_count"] === "number" &&
    Number.isInteger(value["rating_count"]) &&
    value["rating_count"] >= 0
      ? value["rating_count"]
      : 0;

  return {
    ...(id ? { id } : {}),
    slug,
    name,
    tagline: description.split(/[.!?]/, 1)[0]?.trim() || "",
    about: description || "",
    type: businessType,
    categorySlug:
      isRecord(category) && typeof category["slug"] === "string" ? category["slug"] : "",
    categoryLabel:
      isRecord(category) && typeof category["name"] === "string" ? category["name"] : "",
    layout,
    cover: coverUrl ?? "",
    ...(logoUrl ? { logo: logoUrl } : { logo: "" }),
    monogram,
    theme: effectiveTheme,
    verified: false,
    featured: false,
    rating,
    reviews: reviewCount,
    orders: "New on Peniel",
    status: typeof value["status"] === "string" ? value["status"] : "active",
    location: typeof value["location"] === "string" ? value["location"] : "",
    phone: typeof value["phone"] === "string" ? value["phone"] : "",
    email: typeof value["email"] === "string" ? value["email"] : "",
    hours,
    delivery: deliveryText,
    fulfilment,
    groups: [...new Set(products.map((product) => product.group))],
    products,
    published,
    paused,
    acceptingOrders,
    acceptingBookings,
    ...(themeCustomizations ? { themeCustomizations } : {}),
    ...(templateId ? { templateId } : {}),
  };
}

/**
 * Classify a `/api/vendors?slug=` lookup so the UI can distinguish a genuine
 * missing/unpublished vendor from a temporary backend failure.
 */
export function classifyStorefrontLookup(
  httpOk: boolean,
  httpStatus: number,
  result: unknown,
): StorefrontStatus {
  if (!httpOk) {
    // 5xx / service errors are temporary; 4xx means genuinely not found.
    return httpStatus >= 500 ? "service_error" : "not_found";
  }
  if (!isRecord(result) || result["ok"] !== true || !Array.isArray(result["data"])) {
    return "service_error";
  }
  if (result["data"].length === 0) return "not_found";
  return "ready";
}

/** Remove a vendor from a marketplace list by slug and/or primary key. */
export function removeVendorFromList<T extends { id?: string; slug: string }>(
  list: T[],
  identifiers: { id?: string | undefined; slug?: string | undefined },
): T[] {
  const { id, slug } = identifiers;
  if (!id && !slug) return list;
  return list.filter((vendor) => !((slug && vendor.slug === slug) || (id && vendor.id === id)));
}

/** Insert or replace a vendor in a marketplace list (dedup by slug or id). */
export function upsertVendorInList<T extends { id?: string; slug: string }>(
  list: T[],
  vendor: T,
): T[] {
  const index = list.findIndex(
    (item) => item.slug === vendor.slug || (vendor.id != null && item.id === vendor.id),
  );
  if (index === -1) return [vendor, ...list];
  const next = [...list];
  next[index] = vendor;
  return next;
}
