import assert from "node:assert/strict";
import test from "node:test";

import { handleCommerceRequest } from "./commerce.ts";

const env = {
  SUPABASE_URL: "https://project.supabase.co",
  SUPABASE_ANON_KEY: "test-publishable-key",
};

async function withFetchMock<T>(mock: typeof fetch, run: () => Promise<T>): Promise<T> {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = mock;
  try {
    return await run();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

function vendorsRequest(): Request {
  return new Request("https://peniel.test/api/vendors");
}

test("public vendors endpoint returns an empty list as-is (no demo substitution)", async () => {
  const response = await withFetchMock(
    async () => Response.json([]),
    () => handleCommerceRequest(vendorsRequest(), env),
  );

  assert.ok(response);
  assert.equal(response.status, 200);
  const body = (await response.json()) as { ok: boolean; data: unknown[] };
  assert.equal(body.ok, true);
  assert.deepEqual(body.data, []);
});

test("public vendors endpoint surfaces upstream failure as an error, never fake vendors", async () => {
  const response = await withFetchMock(
    async () => new Response("upstream down", { status: 500 }),
    () => handleCommerceRequest(vendorsRequest(), env),
  );

  assert.ok(response);
  assert.equal(response.status, 502);
  const body = (await response.json()) as { ok: boolean; error?: string; data?: unknown[] };
  assert.equal(body.ok, false);
  assert.equal(body.data, undefined);
  assert.match(body.error ?? "", /temporarily unavailable/i);
});

test("public vendors responses are explicitly non-cacheable", async () => {
  const response = await withFetchMock(
    async () => Response.json([]),
    () => handleCommerceRequest(vendorsRequest(), env),
  );

  assert.ok(response);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("public vendors endpoint preserves the persisted storefront template_id", async () => {
  const vendor = {
    id: "vendor-1",
    slug: "lagos-bites",
    name: "Lagos Bites",
    description: "Fresh meals",
    business_type: "restaurant",
    location: "Lagos",
    phone: null,
    fulfilment: "order",
    categories: { slug: "restaurants", name: "Restaurants" },
    storefronts: [
      {
        template_id: "lagos-noir",
        layout: "grid",
        theme: { accent: "#d4a72c" },
        logo_object_key: "store-logo/vendors/abcd/1234.png",
        cover_object_key: null,
        opening_hours: {},
      },
    ],
    products: [],
    reviews: [],
  };

  const response = await withFetchMock(
    async () => Response.json([vendor]),
    () => handleCommerceRequest(vendorsRequest(), env),
  );

  assert.ok(response);
  const body = (await response.json()) as {
    ok: boolean;
    data: { slug: string; storefronts: { template_id: string }[] }[];
  };
  assert.equal(body.ok, true);
  assert.equal(body.data[0]?.slug, "lagos-bites");
  assert.equal(body.data[0]?.storefronts[0]?.template_id, "lagos-noir");
});

test("vendor creation requires authentication and never writes without an identity", async () => {
  let fetchCalled = false;
  const response = await withFetchMock(
    async () => {
      fetchCalled = true;
      return Response.json([]);
    },
    () =>
      handleCommerceRequest(
        new Request("https://peniel.test/api/vendors", {
          method: "POST",
          headers: { origin: "https://peniel.test", "content-type": "application/json" },
          body: JSON.stringify({ name: "No Auth", slug: "no-auth", categorySlug: "restaurants" }),
        }),
        env,
      ),
  );

  assert.ok(response);
  assert.equal(response.status, 401);
  const body = (await response.json()) as { ok: boolean; error?: string };
  assert.equal(body.ok, false);
  assert.equal(fetchCalled, false);
});