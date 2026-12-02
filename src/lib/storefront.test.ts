import assert from "node:assert/strict";
import test from "node:test";

import {
  NEUTRAL_THEME,
  buildR2Url,
  classifyStorefrontLookup,
  isStorefrontPublished,
  mapBackendVendorForLoader,
  removeVendorFromList,
  resolveStorefrontTheme,
  stableVariantIndex,
  upsertVendorInList,
} from "./storefront.ts";

const TEMPLATE_THEME = {
  bg: "#000000",
  ink: "#ffffff",
  accent: "#ff0000",
  accentInk: "#ffffff",
  soft: "#111111",
  line: "rgba(255,255,255,0.2)",
  radius: "1rem",
  heading: "var(--font-display)",
};

test("stableVariantIndex is repeatable and stays within the available variants", () => {
  const first = stableVariantIndex("same-category-vendor", 7);
  assert.equal(first, stableVariantIndex("same-category-vendor", 7));
  assert.ok(first >= 0 && first < 7);
  assert.notEqual(
    stableVariantIndex("restaurant-one", 12),
    stableVariantIndex("restaurant-two", 12),
  );
  assert.equal(stableVariantIndex("vendor", 0), 0);
});

test("isStorefrontPublished only trusts a non-empty publication timestamp", () => {
  assert.equal(isStorefrontPublished("2026-01-01T00:00:00Z"), true);
  assert.equal(isStorefrontPublished(""), false);
  assert.equal(isStorefrontPublished("   "), false);
  assert.equal(isStorefrontPublished(null), false);
  assert.equal(isStorefrontPublished(undefined), false);
  assert.equal(isStorefrontPublished(123), false);
});

test("resolveStorefrontTheme applies template defaults then DB customizations", () => {
  // No customizations: template wins verbatim.
  assert.deepEqual(resolveStorefrontTheme(TEMPLATE_THEME, undefined), TEMPLATE_THEME);

  // Per-key override; unspecified keys fall back to the template default.
  const merged = resolveStorefrontTheme(TEMPLATE_THEME, {
    accent: "#00ff00",
    radius: "0rem",
  });
  assert.equal(merged.accent, "#00ff00");
  assert.equal(merged.radius, "0rem");
  assert.equal(merged.bg, TEMPLATE_THEME.bg);
  assert.equal(merged.ink, TEMPLATE_THEME.ink);
});

test("mapBackendVendorForLoader derives publication from published_at", () => {
  const base = {
    slug: "lagos-grill",
    name: "Lagos Grill",
    description: "Grill. Good food.",
    business_type: "restaurant",
    fulfilment: "order",
  };

  const unpublished = mapBackendVendorForLoader({
    ...base,
    storefronts: [{ template_id: "lagos-noir", layout: "cinematic" }],
  });
  assert.equal(unpublished.published, false);
  assert.equal(unpublished.templateId, "lagos-noir");
  assert.deepEqual(unpublished.theme, NEUTRAL_THEME);
  assert.equal(unpublished.themeCustomizations, undefined);

  const published = mapBackendVendorForLoader({
    ...base,
    storefronts: [
      {
        template_id: "lagos-noir",
        layout: "cinematic",
        published_at: "2026-01-01T00:00:00Z",
        theme: { accent: "#123456" },
      },
    ],
  });
  assert.equal(published.published, true);
  assert.equal(published.templateId, "lagos-noir");
  assert.equal(published.theme.accent, "#123456");
  assert.deepEqual(published.themeCustomizations, { accent: "#123456" });
});

test("mapBackendVendorForLoader reads delivery settings", () => {
  const vendor = mapBackendVendorForLoader({
    slug: "spa",
    name: "Spa",
    description: "Relax.",
    business_type: "beauty",
    fulfilment: "booking",
    storefronts: [
      {
        layout: "reservation",
        published_at: "2026-01-01T00:00:00Z",
        delivery_settings: { paused: true, acceptingBookings: false },
      },
    ],
  });
  assert.equal(vendor.paused, true);
  assert.equal(vendor.acceptingOrders, true);
  assert.equal(vendor.acceptingBookings, false);
  assert.equal(vendor.layout, "reservation");
});

test("mapBackendVendorForLoader preserves existing vendor branding, catalog, variants, and ratings", () => {
  const vendor = mapBackendVendorForLoader({
    id: "vendor-1",
    slug: "saved-fashion-store",
    name: "Saved Fashion Store",
    description: "Tailored pieces. Made in Lagos.",
    business_type: "fashion",
    location: "Ikeja, Lagos",
    rating_avg: 4.7,
    rating_count: 12,
    categories: [{ slug: "fashion", name: "Fashion" }],
    storefronts: [
      {
        template_id: "ankara-bloom",
        layout: "grid",
        logo_object_key: "vendor/logo.png",
        cover_object_key: "vendor/cover.jpg",
        published_at: "2026-01-01T00:00:00Z",
      },
    ],
    products: [
      {
        id: "product-1",
        name: "Adire Shirt",
        description: "Hand-dyed cotton shirt",
        group_name: "Shirts",
        price_minor: 1250000,
        attributes: {
          image_url: "https://cdn.example.com/shirt.jpg",
          gallery_object_keys: ["vendor/shirt-back.jpg"],
          sizes: ["XS", null, "S", "M", "L"],
          colors: ["Indigo", null, "Ochre"],
        },
      },
    ],
  });

  assert.equal(vendor.id, "vendor-1");
  assert.equal(vendor.slug, "saved-fashion-store");
  assert.equal(vendor.name, "Saved Fashion Store");
  assert.equal(vendor.about, "Tailored pieces. Made in Lagos.");
  assert.equal(vendor.location, "Ikeja, Lagos");
  assert.equal(vendor.templateId, "ankara-bloom");
  assert.equal(vendor.logo, "https://pub-d473c936045541be8e8ec4972efdf0ea.r2.dev/vendor/logo.png");
  assert.equal(
    vendor.cover,
    "https://pub-d473c936045541be8e8ec4972efdf0ea.r2.dev/vendor/cover.jpg",
  );
  assert.equal(vendor.rating, 4.7);
  assert.equal(vendor.reviews, 12);
  assert.deepEqual(vendor.products[0], {
    id: "product-1",
    name: "Adire Shirt",
    desc: "Hand-dyed cotton shirt",
    price: 12500,
    group: "Shirts",
    images: [
      "https://cdn.example.com/shirt.jpg",
      "https://pub-d473c936045541be8e8ec4972efdf0ea.r2.dev/vendor/shirt-back.jpg",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Indigo", "Ochre"],
  });
});

test("classifyStorefrontLookup separates not_found from service_error", () => {
  assert.equal(classifyStorefrontLookup(true, 200, { ok: true, data: [] }), "not_found");
  assert.equal(classifyStorefrontLookup(true, 200, { ok: true, data: [{}] }), "ready");
  assert.equal(classifyStorefrontLookup(false, 404, null), "not_found");
  assert.equal(classifyStorefrontLookup(false, 500, null), "service_error");
  assert.equal(classifyStorefrontLookup(true, 200, { ok: false }), "service_error");
  assert.equal(classifyStorefrontLookup(true, 200, null), "service_error");
});

test("removeVendorFromList matches by slug or primary key", () => {
  const list = [
    { id: "1", slug: "a" },
    { id: "2", slug: "b" },
  ];
  assert.deepEqual(removeVendorFromList(list, { slug: "a" }), [{ id: "2", slug: "b" }]);
  assert.deepEqual(removeVendorFromList(list, { id: "2" }), [{ id: "1", slug: "a" }]);
  assert.equal(removeVendorFromList(list, {}), list);
});

test("upsertVendorInList inserts new vendors and replaces existing ones", () => {
  const list = [{ id: "1", slug: "a" }];
  const inserted = upsertVendorInList(list, { id: "2", slug: "b" });
  assert.deepEqual(inserted, [
    { id: "2", slug: "b" },
    { id: "1", slug: "a" },
  ]);

  const replaced = upsertVendorInList(list, { id: "1", slug: "a" });
  assert.equal(replaced.length, 1);
  assert.equal(replaced[0]!.id, "1");
});

test("buildR2Url percent-encodes each path segment", () => {
  assert.equal(
    buildR2Url("logos/a b.png", "https://cdn.example.com"),
    "https://cdn.example.com/logos/a%20b.png",
  );
  assert.equal(buildR2Url("", "https://cdn.example.com"), undefined);
  assert.equal(buildR2Url(undefined, "https://cdn.example.com"), undefined);
});
