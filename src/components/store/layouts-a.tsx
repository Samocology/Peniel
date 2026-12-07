import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
  Plus,
  Sparkles,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { naira, type Vendor } from "@/lib/data";
import { GroupTabs, ItemArt, ItemLink, Price, StoreBadges } from "./store-kit";

/* ─────────────── 1. CINEMATIC — Dark premium restaurant ─────────────── */

export function CinematicStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  const isHospitality = vendor.type === "hotel";
  const itemsLabel = isHospitality ? "Accommodation & experiences" : "The menu";
  const actionLabel = isHospitality ? "Explore options" : "Explore menu";

  return (
    <div className="storefront-signature-cinematic">
      <section className="relative min-h-[590px] overflow-hidden sm:min-h-[680px]">
        {vendor.cover ? (
          <img
            src={vendor.cover}
            alt={`${vendor.name} storefront`}
            className="absolute inset-0 size-full object-cover"
            width={1800}
            height={1100}
            fetchPriority="high"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${t.soft}, ${t.bg})`,
            }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(105deg, ${t.bg}f5 0%, ${t.bg}a8 48%, ${t.bg}30 100%)`,
          }}
        />
        <div className="relative mx-auto flex min-h-[590px] max-w-7xl items-center px-5 py-24 sm:min-h-[680px] sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.28em]"
              style={{ color: t.accent }}
            >
              {vendor.categoryLabel}
            </p>
            <h1
              className="mt-6 text-[clamp(3rem,7vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.055em]"
              style={{ color: t.ink, fontFamily: t.heading }}
            >
              {vendor.name}
            </h1>
            {vendor.tagline && (
              <p
                className="mt-5 max-w-xl text-xl leading-relaxed sm:text-2xl"
                style={{ color: t.ink }}
              >
                {vendor.tagline}
              </p>
            )}
            {vendor.about && (
              <p
                className="mt-5 max-w-lg text-sm leading-7 opacity-75"
                style={{ color: t.ink }}
              >
                {vendor.about}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#catalogue"
                className="inline-flex min-h-12 items-center gap-3 px-6 py-3 text-sm font-bold"
                style={{
                  background: t.accent,
                  color: t.accentInk,
                  borderRadius: t.radius,
                }}
              >
                {actionLabel}
                <ArrowRight className="size-4" />
              </a>
              <Link
                to="/messages"
                search={{ v: vendor.slug }}
                className="inline-flex min-h-12 items-center border px-6 py-3 text-sm font-semibold"
                style={{
                  color: t.ink,
                  borderColor: `${t.ink}66`,
                  borderRadius: t.radius,
                }}
              >
                Contact the business
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-12 grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center lg:px-12">
        <div
          className="grid size-16 place-items-center border text-xl font-bold"
          style={{
            background: t.soft,
            color: t.accent,
            borderColor: t.line,
            borderRadius: t.radius,
          }}
        >
          {vendor.logo ? (
            <img
              src={vendor.logo}
              alt={`${vendor.name} logo`}
              className="size-full object-contain p-2"
            />
          ) : (
            vendor.monogram
          )}
        </div>
        <div
          className="min-w-0 border p-5"
          style={{
            background: t.soft,
            color: t.ink,
            borderColor: t.line,
            borderRadius: t.radius,
          }}
        >
          <p className="font-semibold">{vendor.name}</p>
          <div className="mt-2">
            <StoreBadges vendor={vendor} />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs opacity-65">
            {vendor.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                {vendor.location}
              </span>
            )}
            {vendor.hours && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" />
                {vendor.hours}
              </span>
            )}
          </div>
        </div>
        <a
          href="#catalogue"
          className="inline-flex min-h-11 items-center justify-center gap-2 px-5 text-xs font-bold"
          style={{
            background: t.accent,
            color: t.accentInk,
            borderRadius: t.radius,
          }}
        >
          {actionLabel}
          <ArrowRight className="size-4" />
        </a>
      </section>

      <section
        id="catalogue"
        className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-12"
      >
        <div>
          <div
            className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b pb-5"
            style={{ borderColor: t.line }}
          >
            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.24em]"
                style={{ color: t.accent }}
              >
                {vendor.categoryLabel}
              </p>
              <h2
                className="mt-2 text-3xl font-semibold tracking-tight"
                style={{ fontFamily: t.heading }}
              >
                {itemsLabel}
              </h2>
            </div>
            <span className="text-xs opacity-55">
              {vendor.products.length}{" "}
              {vendor.products.length === 1 ? "item" : "items"}
            </span>
          </div>
          <GroupTabs vendor={vendor} />
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {vendor.products.map((product, index) => (
              <ItemLink
                key={product.id}
                vendor={vendor}
                product={product}
                className="group overflow-hidden border transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  borderColor: t.line,
                  borderRadius: t.radius,
                  background: t.soft,
                }}
              >
                <div className="relative overflow-hidden">
                  <ItemArt
                    vendor={vendor}
                    seed={index}
                    image={product.images?.[0]}
                    className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-105"
                    label={product.name}
                  />
                  {product.tag && (
                    <span
                      className="absolute left-3 top-3 px-2.5 py-1 text-[10px] font-semibold"
                      style={{ background: t.accent, color: t.accentInk }}
                    >
                      {product.tag}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-semibold">{product.name}</p>
                  {product.desc && (
                    <p className="mt-1 line-clamp-2 text-xs leading-5 opacity-60">
                      {product.desc}
                    </p>
                  )}
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <Price value={product.price} vendor={vendor} />
                    <span
                      className="grid size-8 place-items-center rounded-full"
                      style={{ background: t.accent, color: t.accentInk }}
                    >
                      <Plus className="size-4" />
                    </span>
                  </div>
                </div>
              </ItemLink>
            ))}
          </div>
        </div>
        <StoreSidebar vendor={vendor} />
      </section>
    </div>
  );
}

/* ─────────────── Store Sidebar ─────────────── */

export function StoreSidebar({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  const rows = [
    { icon: MapPin, label: "Location", value: vendor.location },
    { icon: Clock, label: "Opening hours", value: vendor.hours },
    {
      icon: Phone,
      label: "Contact",
      value: "Chat in-app via Vendra — contact details stay private",
    },
    { icon: Truck, label: "Fulfilment", value: vendor.delivery },
  ];
  return (
    <aside className="space-y-4 self-start lg:sticky lg:top-24">
      <div
        className="border p-6"
        style={{ borderColor: t.line, borderRadius: t.radius }}
      >
        <p className="font-semibold tracking-tight">About {vendor.name}</p>
        <p className="mt-2.5 text-sm leading-relaxed opacity-65">
          {vendor.about}
        </p>
      </div>
      <div
        className="space-y-5 border p-6"
        style={{ borderColor: t.line, borderRadius: t.radius }}
      >
        {rows.map((r) => (
          <div key={r.label} className="flex gap-3">
            <r.icon
              className="mt-0.5 size-4 shrink-0"
              strokeWidth={2}
              style={{ color: t.accent }}
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold">{r.label}</p>
              <p className="mt-0.5 text-sm leading-relaxed whitespace-pre-line opacity-60">
                {r.value}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div
        className="border p-6"
        style={{
          borderColor: t.accent + "33",
          borderRadius: t.radius,
          background: t.accent + "0a",
        }}
      >
        <p className="text-sm font-semibold">Payments secured by Vendra Pay</p>
        <p className="mt-1.5 text-xs leading-relaxed opacity-60">
          Card, transfer, USSD and wallet. Your money is protected until the
          order is fulfilled.
        </p>
      </div>
    </aside>
  );
}

/* ─────────────── 2. BUILDER — Meal kit calculator ─────────────── */

export function BuilderStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  const featured = vendor.products[0];
  return (
    <div className="storefront-signature-builder" style={{ color: t.ink }}>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
        <div>
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[11px] font-semibold"
            style={{
              background: t.soft,
              color: t.accent,
              borderRadius: t.radius,
            }}
          >
            <Sparkles className="size-3.5" />
            {vendor.categoryLabel}
          </span>
          <h1
            className="mt-6 text-[clamp(2.8rem,5.5vw,5rem)] font-semibold leading-[1.02] tracking-[-0.05em]"
            style={{ fontFamily: t.heading }}
          >
            {vendor.name}
          </h1>
          {vendor.tagline && (
            <p
              className="mt-5 max-w-lg text-xl leading-relaxed"
              style={{ color: t.accent }}
            >
              {vendor.tagline}
            </p>
          )}
          <p className="mt-5 max-w-lg text-sm leading-7 opacity-65">
            {vendor.about}
          </p>
          <div className="mt-7">
            <StoreBadges vendor={vendor} />
          </div>
          <a
            href="#catalogue"
            className="mt-8 inline-flex min-h-12 items-center gap-3 px-6 py-3 text-sm font-bold"
            style={{
              background: t.accent,
              color: t.accentInk,
              borderRadius: t.radius,
            }}
          >
            Explore products
            <ArrowRight className="size-4" />
          </a>
        </div>
        {featured ? (
          <ItemLink
            vendor={vendor}
            product={featured}
            className="group block overflow-hidden border"
            style={{
              background: t.soft,
              borderColor: t.line,
              borderRadius: t.radius,
            }}
          >
            <div className="relative">
              <ItemArt
                vendor={vendor}
                seed={0}
                image={featured.images?.[0]}
                className="aspect-[5/4] w-full transition-transform duration-700 group-hover:scale-[1.03]"
                label={featured.name}
              />
              {featured.tag && (
                <span
                  className="absolute left-4 top-4 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{ background: t.accent, color: t.accentInk }}
                >
                  {featured.tag}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-50">
                  Featured item
                </p>
                <h2
                  className="mt-2 text-xl font-semibold"
                  style={{ fontFamily: t.heading }}
                >
                  {featured.name}
                </h2>
                {featured.desc && (
                  <p className="mt-1 max-w-md text-xs leading-5 opacity-60">
                    {featured.desc}
                  </p>
                )}
              </div>
              <Price value={featured.price} vendor={vendor} />
            </div>
          </ItemLink>
        ) : (
          <div
            className="grid aspect-[5/4] place-items-center border p-8 text-center"
            style={{
              background: t.soft,
              borderColor: t.line,
              borderRadius: t.radius,
            }}
          >
            <p className="text-sm opacity-60">
              Products will appear here when this store adds them.
            </p>
          </div>
        )}
      </section>
      <section
        id="catalogue"
        className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div
          className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b pb-5"
          style={{ borderColor: t.line }}
        >
          <div>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.22em]"
              style={{ color: t.accent }}
            >
              Browse by category
            </p>
            <h2
              className="mt-2 text-3xl font-semibold"
              style={{ fontFamily: t.heading }}
            >
              Explore the collection
            </h2>
          </div>
          <span className="text-xs opacity-55">
            {vendor.products.length} available items
          </span>
        </div>
        <GroupTabs vendor={vendor} />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vendor.products.map((product, index) => (
            <ItemLink
              key={product.id}
              vendor={vendor}
              product={product}
              className="group flex min-w-0 items-center gap-4 border p-3.5 transition hover:-translate-y-0.5 hover:shadow-lg"
              style={{
                borderColor: t.line,
                borderRadius: t.radius,
                background: t.soft,
              }}
            >
              <ItemArt
                vendor={vendor}
                seed={index}
                image={product.images?.[0]}
                className="size-24 shrink-0 transition-transform group-hover:scale-105"
                label={product.name}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{product.name}</p>
                {product.desc && (
                  <p className="mt-1 line-clamp-2 text-xs leading-5 opacity-60">
                    {product.desc}
                  </p>
                )}
                <div className="mt-2">
                  <Price value={product.price} vendor={vendor} />
                </div>
              </div>
              <ArrowRight
                className="size-4 shrink-0"
                style={{ color: t.accent }}
              />
            </ItemLink>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ─────────────── 3. EDITORIAL — Beauty lounge ─────────────── */

export function EditorialStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  const groups = Array.from(
    new Set([
      ...vendor.groups,
      ...vendor.products
        .map((product) => product.group)
        .filter((group): group is string => Boolean(group)),
    ]),
  );
  const groupedProducts = groups
    .map((group) => ({
      group,
      products: vendor.products.filter((product) => product.group === group),
    }))
    .filter((entry) => entry.products.length > 0);
  const ungroupedProducts = vendor.products.filter((product) => !product.group);
  if (ungroupedProducts.length) {
    groupedProducts.push({
      group: groups.length ? "More services" : "Available services",
      products: ungroupedProducts,
    });
  }

  return (
    <div
      className="storefront-page storefront-signature-editorial store-category-beauty"
      style={{ background: t.bg, color: t.ink }}
    >
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p
              className="text-[13px] font-semibold tracking-[0.22em] uppercase"
              style={{ color: t.accent }}
            >
              {vendor.categoryLabel}
            </p>
            <p
              className="mt-5 text-5xl leading-[1.08] sm:text-6xl"
              style={{ fontFamily: "var(--font-script)", color: t.ink }}
            >
              {vendor.tagline || vendor.name}
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed opacity-65">
              {vendor.about}
            </p>
            <div className="mt-7">
              <StoreBadges vendor={vendor} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#catalogue"
                className="px-7 py-3.5 text-sm font-bold transition hover:opacity-90"
                style={{
                  background: t.accent,
                  color: t.accentInk,
                  borderRadius: "999px",
                }}
              >
                Explore services
              </a>
              <Link
                to="/messages"
                search={{ v: vendor.slug }}
                className="border px-7 py-3.5 text-sm font-semibold transition hover:opacity-80"
                style={{
                  borderColor: t.accent + "66",
                  color: t.accent,
                  borderRadius: "999px",
                }}
              >
                Chat with us
              </Link>
            </div>
          </div>
          <div
            className="store-editorial-cover relative overflow-hidden shadow-2xl"
            style={{
              borderRadius: "200px 200px 20px 20px",
              background: t.soft,
            }}
          >
            {vendor.cover ? (
              <img
                src={vendor.cover}
                alt={`${vendor.name} beauty storefront`}
                className="h-96 w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                width={1600}
                height={900}
                fetchPriority="high"
              />
            ) : (
              <div className="grid h-96 place-items-center" aria-hidden="true">
                <span
                  className="text-6xl font-medium"
                  style={{ color: t.accent, fontFamily: t.heading }}
                >
                  {vendor.monogram}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="catalogue"
        className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_330px]"
      >
        <div>
          {/* section heading */}
          <div className="mb-10">
            <p
              className="text-[10px] font-bold tracking-[0.28em] uppercase"
              style={{ color: t.accent }}
            >
              Service menu
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Book a service
            </h2>
            <p className="mt-2 text-sm opacity-55">
              Browse the services and options currently listed by this business.
            </p>
          </div>

          {/* ─── Premium service cards ─── */}
          <div className="space-y-14">
            {groupedProducts.length ? (
              groupedProducts.map(({ group, products: items }, giIndex) => (
                <div key={group}>
                  {/* editorial group header */}
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p
                        className="text-[10px] font-bold tracking-[0.28em] uppercase"
                        style={{ color: t.accent }}
                      >
                        {String(giIndex + 1).padStart(2, "0")} — Service
                      </p>
                      <h3
                        className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
                        style={{ fontFamily: t.heading }}
                      >
                        {group}
                      </h3>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium tracking-wide uppercase opacity-40">
                      {items.length} {items.length === 1 ? "option" : "options"}
                    </span>
                  </div>
                  <div
                    className="mb-7 h-px"
                    style={{
                      background: `linear-gradient(to right, ${t.accent}, ${t.line}, transparent)`,
                    }}
                  />

                  <div className="grid gap-4">
                    {items.map((p, i) => (
                      <ItemLink
                        key={p.id}
                        vendor={vendor}
                        product={p}
                        className="group relative block overflow-hidden border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                        style={{
                          borderColor: t.line,
                          borderRadius: t.radius,
                          background: t.bg,
                        }}
                      >
                        {/* accent hairline grows on hover */}
                        <span
                          className="absolute top-0 left-0 h-full w-[3px] origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100"
                          style={{ background: t.accent }}
                        />
                        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-stretch sm:gap-6 sm:p-6">
                          {/* thumbnail */}
                          <div className="relative shrink-0 overflow-hidden sm:w-32">
                            <ItemArt
                              vendor={vendor}
                              seed={i}
                              image={p.images?.[0]}
                              label={p.name}
                              className="h-40 w-full transition-transform duration-700 group-hover:scale-105 sm:h-28"
                            />
                            {p.tag && (
                              <span
                                className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[9px] font-bold tracking-[0.1em] uppercase shadow-sm"
                                style={{
                                  background: t.accent,
                                  color: t.accentInk,
                                }}
                              >
                                {p.tag}
                              </span>
                            )}
                          </div>

                          {/* body */}
                          <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="min-w-0 flex-1">
                              <h4
                                className="text-lg leading-snug font-semibold tracking-tight sm:text-xl"
                                style={{ fontFamily: t.heading }}
                              >
                                {p.name}
                              </h4>
                              {p.desc && (
                                <p className="mt-1.5 max-w-md text-sm leading-relaxed opacity-65">
                                  {p.desc}
                                </p>
                              )}

                              {/* meta chips */}
                              <div className="mt-3 flex flex-wrap items-center gap-2">
                                {p.meta && (
                                  <span
                                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium"
                                    style={{ borderColor: t.line }}
                                  >
                                    <CalendarCheck
                                      className="size-3"
                                      strokeWidth={2}
                                      style={{ color: t.accent }}
                                    />
                                    {p.meta}
                                  </span>
                                )}
                                {p.tag && (
                                  <span
                                    className="inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium"
                                    style={{ borderColor: t.line }}
                                  >
                                    {p.tag}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* price + book */}
                            <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2.5">
                              <div className="text-left sm:text-right">
                                <p className="text-[10px] tracking-[0.14em] uppercase opacity-40">
                                  from
                                </p>
                                <p
                                  className="text-xl font-bold tabular-nums"
                                  style={{ color: t.accent }}
                                >
                                  {naira(p.price)}
                                </p>
                              </div>
                              <span
                                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-bold tracking-wide transition-all duration-200 group-hover:gap-3 group-hover:shadow-lg"
                                style={{
                                  background: t.accent,
                                  color: t.accentInk,
                                }}
                              >
                                View service
                                <ArrowRight
                                  className="size-3.5"
                                  strokeWidth={2.5}
                                />
                              </span>
                            </div>
                          </div>
                        </div>
                      </ItemLink>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div
                className="border border-dashed px-6 py-12 text-center"
                style={{ borderColor: t.line, borderRadius: t.radius }}
              >
                <p className="text-base font-semibold">
                  Services are being prepared
                </p>
                <p className="mt-2 text-sm opacity-60">
                  Please check back soon or contact {vendor.name} for more
                  information.
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-4 self-start lg:sticky lg:top-24">
          <div
            className="border p-6 shadow-lg"
            style={{
              borderColor: t.line,
              borderRadius: t.radius,
              background: t.soft,
            }}
          >
            <p className="text-sm font-semibold">Need more information?</p>
            <p className="mt-2 text-xs leading-6 opacity-60">
              Contact the business to ask about its services, availability or
              any details not listed here.
            </p>
            {vendor.hours && (
              <p className="mt-4 flex items-start gap-2 text-xs leading-5 opacity-65">
                <Clock
                  className="mt-0.5 size-4 shrink-0"
                  style={{ color: t.accent }}
                />
                {vendor.hours}
              </p>
            )}
            <Link
              to="/messages"
              search={{ v: vendor.slug }}
              className="mt-5 block py-3.5 text-center text-sm font-bold transition hover:opacity-90"
              style={{
                background: t.accent,
                color: t.accentInk,
                borderRadius: t.radius,
              }}
            >
              Contact the business
            </Link>
          </div>
          <StoreSidebar vendor={vendor} />
        </aside>
      </section>
    </div>
  );
}

/* ─────────────── 4. GALLERY — Fashion atelier ─────────────── */

export function GalleryStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  const [activeGroup, setActiveGroup] = useState("all");
  const groups = Array.from(
    new Set(vendor.products.map((product) => product.group).filter(Boolean)),
  ) as string[];
  const filteredProducts = vendor.products.filter(
    (product) => activeGroup === "all" || product.group === activeGroup,
  );

  const scrollToSection = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className={`storefront-page storefront-signature-gallery store-category-${vendor.type === "fresh-food" ? "food" : vendor.type}`}
      style={{ background: t.bg, color: t.ink }}
    >
      <section
        id="shop"
        className="relative isolate min-h-[620px] overflow-hidden sm:min-h-[700px]"
      >
        {vendor.cover ? (
          <img
            src={vendor.cover}
            alt={`${vendor.name} storefront`}
            className="absolute inset-0 -z-20 size-full object-cover"
            width={1800}
            height={1200}
            fetchPriority="high"
          />
        ) : (
          <div
            className="absolute inset-0 -z-20"
            style={{
              background: `radial-gradient(circle at 72% 28%, ${t.accent}35, transparent 34%), linear-gradient(135deg, ${t.soft}, ${t.bg})`,
            }}
          />
        )}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(180deg, ${t.bg}55 0%, ${t.bg}08 35%, ${t.bg}e8 100%)`,
          }}
        />

        <div className="absolute inset-x-0 top-0 mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
          <div
            className="flex items-center justify-between gap-4 border-b pb-4"
            style={{ borderColor: `${t.ink}33` }}
          >
            <div className="flex min-w-0 items-center gap-3">
              {vendor.logo ? (
                <img
                  src={vendor.logo}
                  alt={`${vendor.name} logo`}
                  className="size-10 rounded-full border object-contain p-1"
                  style={{ borderColor: `${t.ink}33`, background: `${t.bg}cc` }}
                />
              ) : (
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold"
                  style={{ background: t.accent, color: t.accentInk }}
                >
                  {vendor.monogram}
                </span>
              )}
              <span className="truncate text-xs font-semibold tracking-[0.14em] uppercase">
                {vendor.name}
              </span>
            </div>
            <span className="shrink-0 text-[10px] font-semibold tracking-[0.18em] uppercase opacity-65">
              {vendor.categoryLabel}
            </span>
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-end px-5 pb-16 pt-32 sm:min-h-[700px] sm:px-8 sm:pb-20 lg:px-12">
          <div className="grid w-full gap-8 md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <div className="max-w-3xl">
              <p
                className="text-[10px] font-bold tracking-[0.28em] uppercase sm:text-xs"
                style={{ color: t.accent }}
              >
                {vendor.categoryLabel}
              </p>
              <h1
                className="mt-5 max-w-4xl text-[clamp(3.25rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.065em]"
                style={{ fontFamily: t.heading, overflowWrap: "anywhere" }}
              >
                {vendor.name}
              </h1>
              {vendor.tagline && (
                <p className="mt-5 max-w-xl text-lg leading-relaxed opacity-85 sm:text-2xl">
                  {vendor.tagline}
                </p>
              )}
            </div>
            <div className="max-w-md md:justify-self-end">
              {vendor.about && (
                <p className="text-sm leading-7 opacity-75 sm:text-base">
                  {vendor.about}
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("collection")}
                  className="inline-flex min-h-12 items-center gap-3 px-6 py-3 text-xs font-bold tracking-[0.12em] uppercase transition hover:opacity-90"
                  style={{
                    background: t.accent,
                    color: t.accentInk,
                    borderRadius: t.radius,
                  }}
                >
                  Explore{" "}
                  {vendor.fulfilment === "booking" ? "services" : "collection"}
                  <ArrowRight className="size-4" />
                </button>
                <StoreBadges vendor={vendor} />
              </div>
              {(vendor.location || vendor.hours) && (
                <div
                  className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t pt-5 text-[11px] opacity-75"
                  style={{ borderColor: `${t.ink}33` }}
                >
                  {vendor.location && (
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="size-3.5" /> {vendor.location}
                    </span>
                  )}
                  {vendor.hours && (
                    <span className="inline-flex items-center gap-2">
                      <Clock className="size-3.5" /> {vendor.hours}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id="collection"
        className="scroll-mt-24 border-b"
        style={{ borderColor: t.line, background: t.bg }}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-5 py-5 sm:px-8 lg:px-12 hide-scrollbar">
          <span
            className="shrink-0 pr-3 text-[10px] font-bold tracking-[0.2em] uppercase"
            style={{ color: t.accent }}
          >
            Browse
          </span>
          <button
            type="button"
            onClick={() => setActiveGroup("all")}
            aria-pressed={activeGroup === "all"}
            className="shrink-0 border-b-2 px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition"
            style={{
              borderColor: activeGroup === "all" ? t.accent : "transparent",
              color: t.ink,
              opacity: activeGroup === "all" ? 1 : 0.5,
            }}
          >
            All items
          </button>
          {groups.map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setActiveGroup(group)}
              aria-pressed={activeGroup === group}
              className="shrink-0 border-b-2 px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition"
              style={{
                borderColor: activeGroup === group ? t.accent : "transparent",
                color: t.ink,
                opacity: activeGroup === group ? 1 : 0.5,
              }}
            >
              {group}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div
          className="mb-9 flex flex-wrap items-end justify-between gap-5 border-b pb-6"
          style={{ borderColor: t.line }}
        >
          <div>
            <p
              className="text-[10px] font-bold tracking-[0.24em] uppercase"
              style={{ color: t.accent }}
            >
              {vendor.categoryLabel}
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl"
              style={{ fontFamily: t.heading }}
            >
              {vendor.fulfilment === "booking"
                ? "Available services"
                : "Explore the collection"}
            </h2>
          </div>
          <span className="text-[10px] font-semibold tracking-[0.16em] uppercase opacity-50">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "item" : "items"}
          </span>
        </div>

        {filteredProducts.length ? (
          <div className="grid gap-x-5 gap-y-9 grid-cols-2 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ItemLink
                key={product.id}
                vendor={vendor}
                product={product}
                className="group block min-w-0"
              >
                <div
                  className="relative overflow-hidden"
                  style={{ borderRadius: t.radius, background: t.soft }}
                >
                  <ItemArt
                    vendor={vendor}
                    seed={index}
                    image={product.images?.[0]}
                    label={product.name}
                    className="aspect-[3/4] w-full transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                  {product.tag && (
                    <span
                      className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider"
                      style={{
                        background: t.accent,
                        color: t.accentInk,
                        borderRadius: t.radius,
                      }}
                    >
                      {product.tag}
                    </span>
                  )}
                  <span
                    className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full shadow-lg transition-transform group-hover:scale-110"
                    style={{ background: t.accent, color: t.accentInk }}
                  >
                    <Plus className="size-4" />
                  </span>
                </div>
                <div className="mt-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold tracking-[0.04em] uppercase sm:text-sm">
                      {product.name}
                    </p>
                    {(product.meta || product.group) && (
                      <p className="mt-1 truncate text-[10px] opacity-50">
                        {product.meta || product.group}
                      </p>
                    )}
                    {product.desc && vendor.type !== "fashion" && (
                      <p className="mt-2 line-clamp-2 text-xs leading-5 opacity-55">
                        {product.desc}
                      </p>
                    )}
                  </div>
                  <span
                    className="shrink-0 text-xs font-semibold tabular-nums sm:text-sm"
                    style={{ color: t.accent }}
                  >
                    {naira(product.price)}
                  </span>
                </div>
              </ItemLink>
            ))}
          </div>
        ) : (
          <div
            className="border border-dashed px-6 py-16 text-center"
            style={{
              borderColor: t.line,
              background: t.soft,
              borderRadius: t.radius,
            }}
          >
            <p className="text-sm opacity-65">
              No items are available in this collection yet.
            </p>
          </div>
        )}
      </section>

      <section
        className="border-y"
        style={{ borderColor: t.line, background: t.soft }}
      >
        <div
          className="mx-auto grid max-w-7xl gap-px px-5 sm:grid-cols-2 lg:grid-cols-3 sm:px-8 lg:px-12"
          style={{ background: t.line }}
        >
          {[
            ...(vendor.location || vendor.hours
              ? [
                  {
                    eyebrow: "Visit",
                    title: vendor.location || vendor.name,
                    body: vendor.hours,
                    icon: MapPin,
                  },
                ]
              : []),
            ...(vendor.delivery
              ? [
                  {
                    eyebrow: "Fulfilment",
                    title: "Delivery & collection",
                    body: vendor.delivery,
                    icon: Truck,
                  },
                ]
              : []),
            ...(vendor.about
              ? [
                  {
                    eyebrow: "About",
                    title: vendor.name,
                    body: vendor.about,
                    icon: Sparkles,
                  },
                ]
              : []),
          ].map((panel) => (
            <div
              key={panel.eyebrow}
              className="p-7 sm:p-9"
              style={{ background: t.bg }}
            >
              <div className="flex items-center gap-2">
                <panel.icon className="size-4" style={{ color: t.accent }} />
                <p
                  className="text-[10px] font-bold tracking-[0.22em] uppercase"
                  style={{ color: t.accent }}
                >
                  {panel.eyebrow}
                </p>
              </div>
              <p className="mt-4 text-lg font-semibold tracking-tight">
                {panel.title}
              </p>
              {panel.body && (
                <p className="mt-2 whitespace-pre-line text-sm leading-6 opacity-65">
                  {panel.body}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div
          className="grid gap-8 p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-center"
          style={{ background: t.ink, color: t.bg, borderRadius: t.radius }}
        >
          <div>
            <p
              className="text-[10px] font-bold tracking-[0.24em] uppercase"
              style={{ color: t.accent }}
            >
              Get in touch
            </p>
            <h2
              className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ fontFamily: t.heading }}
            >
              Connect with {vendor.name}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 opacity-70">
              Have a question about an item or service? Start a conversation
              with the business.
            </p>
          </div>
          <Link
            to="/messages"
            search={{ v: vendor.slug }}
            className="inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-xs font-bold uppercase tracking-wider"
            style={{
              background: t.accent,
              color: t.accentInk,
              borderRadius: t.radius,
            }}
          >
            Contact the business <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
