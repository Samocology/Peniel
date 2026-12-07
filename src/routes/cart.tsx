import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShieldCheck, ShoppingBasket, Store, Tag, Trash2, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { useState } from "react";
import { toast } from "sonner";
import { getVendor, naira } from "@/lib/data";
import { app, totalsFor, useApp } from "@/lib/peniel-store";
import { ItemArt } from "@/components/store/store-kit";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart - Peniel" },
      {
        name: "description",
        content:
          "Review items from every Peniel business in one cart and check out securely with Peniel Pay.",
      },
      { property: "og:title", content: "Your cart - Peniel" },
      {
        property: "og:description",
        content: "Review items from every Peniel business in one cart and check out securely.",
      },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const s = useApp();
  const cartLines = s.cart;
  const totals = totalsFor(cartLines, s.promo);
  const [code, setCode] = useState("");
  const groups = Array.from(new Set(cartLines.map((l) => l.vendorSlug)));

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-8">
          <h1 className="text-[clamp(1.5rem,4vw,2rem)] font-bold tracking-tight">Your cart</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {cartLines.length} item{cartLines.length !== 1 ? "s" : ""} from {groups.length} business{groups.length !== 1 ? "es" : ""} · one checkout, one payment
          </p>
        </div>

        {cartLines.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-dashed border-border p-12 sm:p-16 text-center">
            <ShoppingBasket className="mx-auto size-12 text-muted-foreground" />
            <p className="mt-6 text-xl font-bold tracking-tight">Your cart is empty</p>
            <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto">
              Find something you love from a Peniel business.
            </p>
            <Link
              to="/marketplace"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition"
            >
              Explore businesses <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {groups.map((slug) => {
              const lines = cartLines.filter((l) => l.vendorSlug === slug);
              const first = lines[0]!;
              const cartVendor =
                getVendor(slug) ?? s.customVendors?.find((vendor) => vendor.slug === slug);
              return (
                <div key={slug} className="rounded-2xl border border-border bg-white shadow-sm">
                  <div className="border-b border-border px-5 py-4 sm:px-6">
                    <div className="flex min-w-0 items-center gap-2">
                      <Store className="size-4 shrink-0 text-primary" />
                      <Link
                        to="/store/$slug"
                        params={{ slug }}
                        className="truncate text-sm font-semibold hover:text-primary"
                      >
                        {first.vendor}
                      </Link>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {lines.length} item{lines.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="divide-y divide-border">
                    {lines.map((l, index) => (
                      <div
                        key={l.id}
                        className="grid grid-cols-[64px_minmax(0,1fr)] gap-4 p-5 sm:gap-6 sm:p-6 sm:grid-cols-[80px_minmax(0,1fr)_auto]"
                      >
                        <div className="relative shrink-0">
                          {cartVendor ? (
                            <ItemArt
                              vendor={cartVendor}
                              seed={index}
                              label={l.item}
                              image={
                                l.image ??
                                [
                                  ...(cartVendor.products ?? []),
                                  ...(s.accounts[l.vendorSlug]?.products ?? []),
                                ].find(
                                  (product) =>
                                    product.id === l.productId || product.name === l.item,
                                )?.images?.[0]
                              }
                              className="size-20 shrink-0 rounded-xl object-cover sm:size-24"
                            />
                          ) : l.image ? (
                            <img
                              src={l.image}
                              alt={l.item}
                              className="size-20 shrink-0 rounded-xl bg-muted object-cover sm:size-24"
                            />
                          ) : (
                            <div className="size-20 shrink-0 rounded-xl bg-muted sm:size-24" />
                          )}
                          <button
                            onClick={() => {
                              app.setQty(l.id, 0);
                              toast("Removed from cart");
                            }}
                            aria-label="Remove item"
                            className="absolute top-1 right-1 grid size-6 place-items-center rounded-full bg-white/90 backdrop-blur text-muted-foreground hover:text-destructive hover:bg-white transition"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold leading-snug">{l.item}</p>
                          {l.meta && (
                            <p className="mt-1 text-xs text-muted-foreground">{l.meta}</p>
                          )}
                          <div className="mt-4 flex items-center gap-3">
                            <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5">
                              <button
                                onClick={() => app.setQty(l.id, l.qty - 1)}
                                aria-label="Decrease quantity"
                                disabled={l.qty <= 1}
                                className="grid size-8 place-items-center rounded-full text-muted-foreground disabled:opacity-30 hover:bg-muted"
                              >
                                <Minus className="size-3.5" />
                              </button>
                              <span className="w-5 text-center text-sm font-semibold tabular-nums">
                                {l.qty}
                              </span>
                              <button
                                onClick={() => app.setQty(l.id, l.qty + 1)}
                                aria-label="Increase quantity"
                                className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted"
                              >
                                <Plus className="size-3.5" />
                              </button>
                            </div>
                            <p className="ml-auto text-right font-bold tabular-nums">
                              {naira(l.price * l.qty)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            <Link to="/marketplace" className="-mx-4 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-primary border-t border-border hover:bg-muted transition sm:mx-0 sm:border-0 sm:py-2">
              ← Continue shopping
            </Link>

            <aside className="mt-8 space-y-4 rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm sm:sticky sm:top-24">
              <div>
                <p className="mb-4 font-bold text-lg tracking-tight">Order summary</p>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd className="font-bold tabular-nums">{naira(totals.subtotal)}</dd>
                  </div>
                  {totals.discount && (
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Promo discount</dt>
                      <dd className="font-bold tabular-nums text-success">−{naira(totals.discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Delivery fee</dt>
                    <dd className="font-bold tabular-nums">{naira(totals.delivery)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Platform fee (2%)</dt>
                    <dd className="font-bold tabular-nums">{naira(totals.platformFee)}</dd>
                  </div>
                </dl>
                <div className="mt-5 pt-4 border-t border-border flex justify-between">
                  <span className="font-bold">Total</span>
                  <span className="font-display text-xl font-bold text-primary tabular-nums">
                    {naira(totals.total)}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-6 block rounded-xl bg-primary px-0 py-3.5 text-center text-sm font-bold text-primary-foreground transition hover:bg-primary/90 active:scale-95"
              >
                Proceed to checkout
              </Link>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5 text-success" /> Secured by Peniel Pay
              </p>

              <div className="mt-6 rounded-xl border border-border bg-muted/50 p-5">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Tag className="size-4 text-primary" /> Promo code
                </p>
                <div className="mt-3 flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter promo code"
                    className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
                  />
                  <button
                    onClick={() =>
                      app.applyPromo(code)
                        ? toast.success("Promo applied")
                        : toast.error("That code isn't valid")
                    }
                    className="shrink-0 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-primary/20 bg-primary-soft p-5 text-sm">
                <p className="font-semibold">One cart, many businesses</p>
                <p className="mt-1 text-muted-foreground">
                  Each business is paid separately after fulfilment. You only make one payment.
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
