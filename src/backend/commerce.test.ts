import assert from "node:assert/strict";
import test from "node:test";

import { handleCommerceRequest } from "./commerce.ts";

const env = {
  SUPABASE_URL: "https://project.supabase.co",
  SUPABASE_ANON_KEY: "test-publishable-key",
};
const flutterwaveEnv = {
  ...env,
  SUPABASE_SERVICE_ROLE_KEY: "test-service-role-key",
  APP_BASE_URL: "https://peniel.test",
  FLUTTERWAVE_SECRET_KEY: "test-flutterwave-secret",
  FLUTTERWAVE_WEBHOOK_SECRET_HASH: "test-webhook-hash",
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

test("cross-origin commerce mutations are rejected before identity or database requests", async () => {
  let upstreamCalled = false;
  const response = await withFetchMock(
    async () => {
      upstreamCalled = true;
      return Response.json({});
    },
    () =>
      handleCommerceRequest(
        new Request("https://peniel.test/api/checkout", {
          method: "POST",
          headers: { origin: "https://attacker.test" },
        }),
        env,
      ),
  );

  assert.equal(response?.status, 403);
  assert.equal(upstreamCalled, false);
});

test("invalid product cookies cannot fall through to public anonymous catalog access", async () => {
  const response = await withFetchMock(
    async (input) => {
      assert.equal(String(input), `${env.SUPABASE_URL}/auth/v1/user`);
      return new Response(null, { status: 401 });
    },
    () =>
      handleCommerceRequest(
        new Request("https://peniel.test/api/products", {
          headers: { cookie: "peniel_access=invalid-token" },
        }),
        env,
      ),
  );

  assert.equal(response?.status, 401);
});

test("checkout refuses to create an order before payment configuration exists", async () => {
  const calls: string[] = [];
  const response = await withFetchMock(
    async (input) => {
      calls.push(String(input));
      assert.equal(String(input), `${env.SUPABASE_URL}/auth/v1/user`);
      return Response.json({ id: "customer-1", email: "customer@example.test" });
    },
    () =>
      handleCommerceRequest(
        new Request("https://peniel.test/api/checkout", {
          method: "POST",
          headers: {
            origin: "https://peniel.test",
            cookie: "peniel_access=valid-token",
            "content-type": "application/json",
          },
          body: JSON.stringify({
            idempotencyKey: "checkout-key-123",
            items: [{ productId: "123e4567-e89b-12d3-a456-426614174000", quantity: 1 }],
            delivery: {
              fullName: "Test Customer",
              phone: "+2348000000000",
              address: "12 Example Road",
              city: "Lagos",
              state: "Lagos",
            },
          }),
        }),
        env,
      ),
  );

  assert.equal(response?.status, 503);
  assert.equal(calls.length, 1);
  assert.match(((await response?.json()) as { error: string }).error, /no order was placed/i);
});

test("wallet top-up initializes through its own RPC and persists Flutterwave checkout URL", async () => {
  const calls: string[] = [];
  const response = await withFetchMock(
    async (input, init) => {
      const url = String(input);
      calls.push(url);
      if (url.endsWith("/auth/v1/user")) {
        return Response.json({ id: "customer-1", email: "customer@example.test" });
      }
      if (url.endsWith("/rest/v1/rpc/initialize_flutterwave_wallet_topup")) {
        const body = JSON.parse(String(init?.body)) as Record<string, unknown>;
        assert.equal(body["p_reference"], "wallet-topup-wallet-key-123");
        assert.equal(body["p_amount_minor"], 250_000);
        assert.equal(body["p_idempotency_key"], "wallet-key-123");
        return Response.json({
          reference: "wallet-topup-wallet-key-123",
          amount_minor: 250_000,
          checkout_url: null,
        });
      }
      if (url === "https://api.flutterwave.com/v3/payments") {
        const body = JSON.parse(String(init?.body)) as Record<string, unknown>;
        assert.equal(body["tx_ref"], "wallet-topup-wallet-key-123");
        assert.equal(body["amount"], "2500.00");
        assert.equal(
          body["redirect_url"],
          "https://peniel.test/payment?status=success&tx_ref=wallet-topup-wallet-key-123",
        );
        return Response.json({ status: "success", data: { link: "https://checkout.test/pay" } });
      }
      if (url.endsWith("/rest/v1/rpc/set_flutterwave_wallet_topup_checkout_url")) {
        return new Response(null, { status: 204 });
      }
      throw new Error(`Unexpected request: ${url}`);
    },
    () =>
      handleCommerceRequest(
        new Request("https://peniel.test/api/customer/wallet/topup", {
          method: "POST",
          headers: {
            origin: "https://peniel.test",
            cookie: "peniel_access=valid-token",
            "content-type": "application/json",
          },
          body: JSON.stringify({ amount_minor: 250_000, idempotencyKey: "wallet-key-123" }),
        }),
        flutterwaveEnv,
      ),
  );

  assert.equal(response?.status, 200);
  assert.deepEqual((await response?.json()) as unknown, {
    ok: true,
    data: {
      orderId: null,
      reference: "wallet-topup-wallet-key-123",
      paymentUrl: "https://checkout.test/pay",
      walletTopup: true,
    },
  });
  assert.equal(calls.some((url) => url.endsWith("/rest/v1/payments")), false);
  assert.ok(
    calls.some((url) => url.endsWith("/rest/v1/rpc/set_flutterwave_wallet_topup_checkout_url")),
  );
});

test("Flutterwave webhook verifies and confirms wallet top-ups using the wallet RPC", async () => {
  const reference = "wallet-topup-wallet-key-123";
  let confirmationBody: Record<string, unknown> | null = null;
  const response = await withFetchMock(
    async (input, init) => {
      const url = String(input);
      if (url.endsWith("/v3/transactions/12345/verify")) {
        return Response.json({
          status: "success",
          data: {
            id: 12345,
            tx_ref: reference,
            status: "successful",
            amount: 1250,
            currency: "NGN",
          },
        });
      }
      if (url.includes("/rest/v1/wallet_topups?")) {
        return Response.json([{ reference }]);
      }
      if (url.endsWith("/rest/v1/rpc/confirm_flutterwave_wallet_topup")) {
        confirmationBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
        return Response.json("customer-1");
      }
      throw new Error(`Unexpected request: ${url}`);
    },
    () =>
      handleCommerceRequest(
        new Request("https://peniel.test/api/webhooks/flutterwave", {
          method: "POST",
          headers: { "verif-hash": "test-webhook-hash" },
          body: JSON.stringify({ data: { id: 12345, tx_ref: reference } }),
        }),
        flutterwaveEnv,
      ),
  );

  assert.equal(response?.status, 200);
  assert.ok(confirmationBody);
  assert.equal(confirmationBody["p_event_id"], "flutterwave:wallet-topup:12345");
  assert.equal(confirmationBody["p_reference"], reference);
  assert.equal(confirmationBody["p_transaction_id"], "12345");
  assert.equal(confirmationBody["p_amount_minor"], 125_000);
  assert.equal(confirmationBody["p_currency"], "NGN");
  assert.match(String(confirmationBody["p_payload_digest"]), /^[a-f0-9]{64}$/);
});

test("payment return confirms an owned wallet top-up after Flutterwave verification", async () => {
  let confirmationBody: Record<string, unknown> | null = null;
  const reference = "wallet-topup-wallet-key-123";
  const response = await withFetchMock(
    async (input, init) => {
      const url = String(input);
      if (url.endsWith("/auth/v1/user")) {
        return Response.json({ id: "customer-1", email: "customer@example.test" });
      }
      if (url.includes("/rest/v1/payments?")) return Response.json([]);
      if (url.includes("/rest/v1/wallet_topups?")) {
        return Response.json([{ reference, amount_minor: 125_000, currency: "NGN" }]);
      }
      if (url.endsWith("/v3/transactions/12345/verify")) {
        return Response.json({
          status: "success",
          data: {
            id: 12345,
            tx_ref: reference,
            status: "successful",
            amount: 1250,
            currency: "NGN",
          },
        });
      }
      if (url.endsWith("/rest/v1/rpc/confirm_flutterwave_wallet_topup")) {
        confirmationBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
        return Response.json("customer-1");
      }
      throw new Error(`Unexpected request: ${url}`);
    },
    () =>
      handleCommerceRequest(
        new Request("https://peniel.test/api/payments/verify", {
          method: "POST",
          headers: {
            origin: "https://peniel.test",
            cookie: "peniel_access=valid-token",
            "content-type": "application/json",
          },
          body: JSON.stringify({ reference, transactionId: "12345" }),
        }),
        flutterwaveEnv,
      ),
  );

  assert.equal(response?.status, 200);
  assert.ok(confirmationBody);
  assert.equal(confirmationBody["p_event_id"], "return:wallet-topup:12345");
  assert.equal(confirmationBody["p_reference"], reference);
  assert.equal(confirmationBody["p_amount_minor"], 125_000);
});
