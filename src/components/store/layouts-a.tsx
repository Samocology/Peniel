import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Flame,
  Gift,
  MapPin,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Star,
  Truck,
  Users,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { naira, reviews, type Vendor } from "@/lib/data";
import { GroupTabs, ItemArt, ItemLink, Price, StoreBadges } from "./store-kit";

/* ─────────────── 1. CINEMATIC — Dark premium restaurant ─────────────── */

export function CinematicStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  return (
    <div className="storefront-page store-category-food">
      {/* Cinematic Hero */}
      <section className="relative h-[70vh] min-h-[560px] sm:h-[75vh] sm:min-h-[620px]">
        {vendor.cover ? (
          <img
            src={vendor.cover}
            alt={vendor.name}
            className="size-full object-cover"
            width={1600}
            height={900}
            fetchPriority="high"
          />
        ) : (
          <div className="size-full bg-black" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(105deg, ${t.bg}f5 0%, ${t.bg}b0 45%, ${t.bg}22 100%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-white uppercase backdrop-blur-md">
              <span className="size-1.5 rounded-full" style={{ background: t.accent }} />
              {vendor.categoryLabel}
            </span>
            <h1
              className="mt-6 max-w-xl text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] sm:text-6xl font-medium tracking-[-0.04em]"
              style={{ fontFamily: t.heading, color: t.ink }}
            >
              {vendor.name}
            </h1>
            {vendor.tagline && (
              <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-white/80 sm:text-base">
                {vendor.tagline}
              </p>
            )}
            {vendor.about && (
              <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-white/70 sm:text-base">
                {vendor.about}
              </p>
            )}
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/cart"
                className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold tracking-wide text-black transition-transform hover:scale-105 active:scale-95"
                style={{ background: t.accent }}
              >
                {vendor.fulfilment === "order" ? "Order now" : "Book now"} <ArrowRight className="size-4" />
              </Link>
              <button
                className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {vendor.fulfilment === "order" ? "Reserve a table" : "Contact us"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating identity card */}
      <div className="relative z-10 mx-auto -mt-14 max-w-6xl px-5 sm:px-8">
        <div
          className="grid gap-5 rounded-2xl border p-6 shadow-2xl backdrop-blur-xl sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:p-8"
          style={{
            background: `${t.soft}f2`,
            borderColor: t.line,
            color: t.ink,
          }}
        >
          <div
            className="grid size-18 place-items-center rounded-full border-4 text-lg font-bold tracking-tight"
            style={{
              borderColor: t.bg,
              background: t.accent,
              fontFamily: t.heading,
              color: t.accentInk,
            }}
          >
            {vendor.monogram}
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{vendor.name}</h1>
            <div className="mt-2.5">
              <StoreBadges vendor={vendor} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium">
              {vendor.groups.slice(0, 4).map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-black/10 bg-black/5 px-3 py-1"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/cart"
              className="rounded-full px-6 py-3 text-sm font-bold transition hover:opacity-90"
              style={{ background: t.accent, color: t.accentInk }}
            >
              {vendor.fulfilment === "order" ? "Order now" : "Book now"}
            </Link>
            <button
              className="rounded-full border px-6 py-3 text-sm font-semibold transition hover:bg-black/5"
              style={{ borderColor: t.line }}
            >
              {vendor.fulfilment === "order" ? "Reserve a table" : "Contact us"}
            </button>
          </div>
        </div>
      </div>

      {/* Menu + Sidebar */}
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <GroupTabs vendor={vendor} />
          
          <div className="space-y-12">
            {vendor.groups.map((g) => {
              const items = vendor.products.filter((p) => p.group === g);
              if (!items.length) return null;
              return (
                <div key={g}>
                  <h2 className="mb-6 mt-10 flex items-center gap-2.5 text-2xl font-bold tracking-tight">
                    <Flame className="size-6" strokeWidth={2.2} style={{ color: t.accent }} /> {g}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((p, i) => (
                      <ItemLink
                        key={p.id}
                        vendor={vendor}
                        product={p}
                        className="group overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        style={{
                          borderColor: t.line,
                          background: t.bg,
                        }}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <ItemArt
                            vendor={vendor}
                            seed={i}
                            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                            label={p.name}
                          />
                          {p.tag && (
                            <span
                              className="absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold tracking-wide text-white shadow-sm"
                              style={{ background: t.accent }}
                            >
                              {p.tag}
                            </span>
                          )}
                        </div>
                        <div className="p-5">
                          <p className="font-semibold text-[15px] leading-snug">{p.name}</p>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed opacity-60">{p.desc}</p>
                          <div className="mt-4 flex items-center justify-between">
                            <Price value={p.price} vendor={vendor} />
                            <span
                              className="grid size-8 place-items-center rounded-full transition-transform group-hover:scale-110"
                              style={{ background: t.soft, color: t.ink }}
                            >
                              <Plus className="size-4" strokeWidth={2.5} />
                            </span>
                          </div>
                        </div>
                      </ItemLink>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Testimonials */}
          <h2 className="mb-5 mt-12 text-2xl font-bold tracking-tight">What customers are saying</h2>
        </div>

        <StoreSidebar vendor={vendor} />
      </div>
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
      value: "Chat in-app via Peniel — contact details stay private",
    },
    { icon: Truck, label: "Fulfilment", value: vendor.delivery },
  ];
  return (
    <aside className="space-y-4 self-start lg:sticky lg:top-24">
      <div className="rounded-2xl border p-6" style={{ borderColor: t.line }}>
        <p className="font-bold tracking-tight">About {vendor.name}</p>
        <p className="mt-2.5 text-sm leading-relaxed opacity-65">{vendor.about}</p>
      </div>
      <div className="space-y-5 rounded-2xl border p-6" style={{ borderColor: t.line }}>
        {rows.map((r) => (
          <div key={r.label} className="flex gap-3.5">
            <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full" style={{ background: t.soft, color: t.accent }}>
              <r.icon className="size-4" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold">{r.label}</p>
              <p className="mt-1 text-xs leading-relaxed opacity-60 whitespace-pre-line">
                {r.value}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div
        className="rounded-2xl border p-6"
        style={{
          borderColor: t.line,
          background: t.soft,
        }}
      >
        <p className="text-sm font-bold">Payments secured by Peniel Pay</p>
        <p className="mt-1.5 text-xs leading-relaxed opacity-60">
          Card, transfer, USSD and wallet. Your money is protected until the order is fulfilled.
        </p>
      </div>
    </aside>
  );
}

/* ─────────────── 2. BUILDER — Meal kit calculator ─────────────── */

export function BuilderStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  return (
    <div className="storefront-page store-category-food">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
        <div>
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-wide uppercase"
            style={{ background: t.soft, color: t.accent }}
          >
            <Sparkles className="size-3.5" strokeWidth={2.5} /> Signature experience
          </span>
          <h1 className="mt-6 text-[44px] leading-[1.02] font-bold tracking-tight sm:text-6xl">
            Tell us the dish.
            <br />
            <span style={{ color: t.accent }}>We measure everything.</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed opacity-65">{vendor.about}</p>
          <div className="mt-8">
            <StoreBadges vendor={vendor} />
          </div>
        </div>

        {/* Calculator Card */}
        <div
          className="rounded-3xl border p-7 shadow-xl sm:p-9"
          style={{ background: "#fff", borderColor: t.line }}
        >
          <p className="text-xl font-bold tracking-tight">Build your meal kit</p>
          <div className="mt-6 space-y-6 text-sm">
            <div>
              <p className="mb-3 text-[10px] font-bold tracking-[0.16em] uppercase opacity-50">
                Select Dish
              </p>
              <div className="flex flex-wrap gap-2">
                {vendor.groups.map((g, i) => (
                  <span
                    key={g}
                    className="rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer"
                    style={
                      i === 0
                        ? { background: t.accent, color: t.accentInk }
                        : { background: t.soft, color: t.ink, opacity: 0.7 }
                    }
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-[10px] font-bold tracking-[0.16em] uppercase opacity-50">
                Number of People
              </p>
              <div className="flex items-center gap-4">
                <button
                  className="grid size-10 place-items-center rounded-full bg-black/5 transition hover:bg-black/10"
                >
                  <Minus className="size-4" />
                </button>
                <span className="flex items-center gap-2 text-xl font-bold tabular-nums">
                  <Users className="size-5 opacity-40" /> 6
                </span>
                <button
                  className="grid size-10 place-items-center rounded-full transition hover:opacity-90"
                  style={{ background: t.accent, color: t.accentInk }}
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>

            <div>
              <p className="mb-3 text-[10px] font-bold tracking-[0.16em] uppercase opacity-50">
                Protein
              </p>
              <div className="flex flex-wrap gap-2">
                {["Goat meat", "Beef", "Chicken", "Assorted", "None"].map((p, i) => (
                  <span
                    key={p}
                    className="rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer"
                    style={
                      i === 0
                        ? { background: t.accent, color: t.accentInk }
                        : { background: t.soft, color: t.ink, opacity: 0.7 }
                    }
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t pt-6" style={{ borderColor: t.line }}>
              <p className="text-[10px] font-bold tracking-[0.16em] uppercase opacity-50">
                Your kit includes
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium opacity-70">
                {vendor.products.slice(0, 6).map((p) => (
                  <li key={p.id} className="flex gap-2 items-center">
                    <span className="size-1 rounded-full" style={{ background: t.accent }} /> {p.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between border-t pt-6" style={{ borderColor: t.line }}>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider opacity-50">Total</p>
                <p className="mt-1 text-3xl font-bold tabular-nums tracking-tight" style={{ color: t.accent }}>
                  {vendor.products.length > 0 && vendor.products[0] ? naira(vendor.products[0].price) : naira(0)}
                </p>
              </div>
              <Link
                to="/cart"
                className="rounded-full px-8 py-3.5 text-sm font-bold transition hover:opacity-90"
                style={{ background: t.accent, color: t.accentInk }}
              >
                Add to cart
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl">
          <img
            src={vendor.cover}
            alt={vendor.name}
            loading="lazy"
            className="h-64 w-full object-cover transition-transform duration-700 hover:scale-[1.02] sm:h-96"
            width={1600}
            height={900}
          />
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <GroupTabs vendor={vendor} />
          <div className="mt-10 space-y-12">
            {vendor.groups.map((g) => {
              const items = vendor.products.filter((p) => p.group === g);
              if (!items.length) return null;
              return (
                <div key={g}>
                  <h2 className="mb-5 text-2xl font-bold tracking-tight">{g}</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {items.map((p, i) => (
                      <ItemLink
                        key={p.id}
                        vendor={vendor}
                        product={p}
                        className="group flex items-center gap-4 rounded-2xl border p-4 transition-all hover:shadow-lg"
                        style={{
                          borderColor: t.line,
                          background: "#fff",
                        }}
                      >
                        <div className="size-24 shrink-0 overflow-hidden rounded-xl">
                          <ItemArt
                            vendor={vendor}
                            seed={i}
                            className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold text-[15px]">{p.name}</p>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed opacity-60">{p.desc}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <Price value={p.price} vendor={vendor} />
                            {p.meta && (
                              <span className="text-[11px] font-medium opacity-45">· {p.meta}</span>
                            )}
                          </div>
                        </div>
                        <span
                          className="grid size-9 shrink-0 place-items-center rounded-full transition-transform group-hover:scale-110"
                          style={{ background: t.soft, color: t.ink }}
                        >
                          <Plus className="size-4" strokeWidth={2.5} />
                        </span>
                      </ItemLink>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <StoreSidebar vendor={vendor} />
      </div>
    </div>
  );
}

/* ─────────────── 3. EDITORIAL — Beauty lounge ─────────────── */

export function EditorialStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  return (
    <div className="storefront-page store-category-beauty">
      <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p
              className="text-[12px] font-bold tracking-[0.24em] uppercase"
              style={{ color: t.accent }}
            >
              {vendor.categoryLabel}
            </p>
            <p
              className="mt-6 text-6xl leading-[1.05] sm:text-8xl"
              style={{ fontFamily: t.heading, color: t.ink }}
            >
              {vendor.name}
              <br />
              <span style={{ color: t.accent }}>{vendor.tagline}</span>
            </p>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed opacity-65">{vendor.about}</p>
            <div className="mt-7">
              <StoreBadges vendor={vendor} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/cart"
                className="rounded-full px-8 py-3.5 text-sm font-bold transition hover:opacity-90"
                style={{
                  background: t.accent,
                  color: t.accentInk,
                }}
              >
                Book an appointment
              </Link>
              <Link
                to="/messages"
                search={{ v: vendor.slug }}
                className="rounded-full border px-8 py-3.5 text-sm font-bold transition hover:bg-black/5"
                style={{
                  borderColor: t.line,
                  color: t.ink,
                }}
              >
                Chat with us
              </Link>
            </div>
          </div>
          <div
            className="overflow-hidden shadow-2xl"
            style={{ borderRadius: "200px 200px 24px 24px" }}
          >
            <img
              src={vendor.cover}
              alt={vendor.name}
              className="h-[500px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              width={1600}
              height={900}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <div className="mb-10">
            <p
              className="text-[11px] font-bold tracking-[0.24em] uppercase"
              style={{ color: t.accent }}
            >
              Service menu
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Book a service
            </h2>
            <p className="mt-3 text-sm opacity-55">
              Choose a service, pick your specialist and time.
            </p>
          </div>

          <div className="space-y-14">
            {vendor.groups.map((g, giIndex) => {
              const items = vendor.products.filter((p) => p.group === g);
              if (!items.length) return null;
              return (
                <div key={g}>
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p
                        className="text-[10px] font-bold tracking-[0.24em] uppercase"
                        style={{ color: t.accent }}
                      >
                        {String(giIndex + 1).padStart(2, "0")} — Service
                      </p>
                      <h3
                        className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
                        style={{ fontFamily: t.heading }}
                      >
                        {g}
                      </h3>
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold tracking-wider uppercase opacity-40">
                      {items.length} {items.length === 1 ? "option" : "options"}
                    </span>
                  </div>
                  <div
                    className="mb-8 h-px w-full"
                    style={{ background: t.line }}
                  />

                  <div className="grid gap-4">
                    {items.map((p, i) => (
                      <ItemLink
                        key={p.id}
                        vendor={vendor}
                        product={p}
                        className="group relative block overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        style={{
                          borderColor: t.line,
                          background: t.bg,
                        }}
                      >
                        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                          <div className="relative shrink-0 overflow-hidden rounded-xl sm:w-32">
                            <ItemArt
                              vendor={vendor}
                              seed={i}
                              className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-32"
                            />
                            {p.tag && (
                              <span
                                className="absolute left-2 top-2 rounded-full px-2.5 py-1 text-[9px] font-bold tracking-[0.1em] uppercase shadow-sm"
                                style={{
                                  background: t.accent,
                                  color: t.accentInk,
                                }}
                              >
                                {p.tag}
                              </span>
                            )}
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="min-w-0 flex-1">
                              <h4
                                className="text-xl leading-snug font-bold tracking-tight"
                                style={{ fontFamily: t.heading }}
                              >
                                {p.name}
                              </h4>
                              {p.desc && (
                                <p className="mt-2 max-w-md text-sm leading-relaxed opacity-65">
                                  {p.desc}
                                </p>
                              )}
                              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                                {p.meta && (
                                  <span
                                    className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1.5 text-[11px] font-semibold"
                                  >
                                    <CalendarCheck className="size-3.5" strokeWidth={2.5} />
                                    {p.meta}
                                  </span>
                                )}
                                <span
                                  className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1.5 text-[11px] font-semibold opacity-70"
                                >
                                  <Star className="size-3.5" style={{ color: "#F59E0B", fill: "#F59E0B" }} />
                                  Top rated
                                </span>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center justify-between gap-5 sm:flex-col sm:items-end sm:gap-3">
                              <div className="text-left sm:text-right">
                                <p className="text-[10px] font-bold tracking-[0.1em] uppercase opacity-40">from</p>
                                <p className="text-xl font-bold tabular-nums tracking-tight" style={{ color: t.accent }}>
                                  {naira(p.price)}
                                </p>
                              </div>
                              <span
                                className="inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[13px] font-bold tracking-wide transition-all duration-200 group-hover:gap-3"
                                style={{
                                  background: t.accent,
                                  color: t.accentInk,
                                }}
                              >
                                Book
                                <ArrowRight className="size-4" strokeWidth={2.5} />
                              </span>
                            </div>
                          </div>
                        </div>
                      </ItemLink>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="space-y-6 self-start lg:sticky lg:top-28">
          <div
            className="rounded-2xl border p-6 shadow-xl"
            style={{ borderColor: t.line, background: "#fff" }}
          >
            <p className="flex items-center gap-2 font-bold text-lg">
              <CalendarCheck className="size-5" strokeWidth={2.5} style={{ color: t.accent }} />
              Available today
            </p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
              {["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"].map((s, i) => (
                <span
                  key={s}
                  className="cursor-pointer rounded-full py-2.5 text-center font-bold transition hover:opacity-80"
                  style={
                    i === 3
                      ? { background: t.accent, color: t.accentInk }
                      : { background: t.soft, color: t.ink, opacity: 0.7 }
                  }
                >
                  {s}
                </span>
              ))}
            </div>
            <p className="mt-5 text-[11px] font-medium leading-relaxed opacity-50">
              Specialists: Esther B., Joy N., Amaka T.
            </p>
            <Link
              to="/checkout"
              className="mt-5 block rounded-full py-3.5 text-center text-sm font-bold transition hover:opacity-90"
              style={{ background: t.accent, color: t.accentInk }}
            >
              Confirm 14:30 slot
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
  const [activeGroup, setActiveGroup] = useState(vendor.groups[0] ?? "New Season");
  const filteredProducts = vendor.products.filter(
    (product) => product.group === activeGroup || activeGroup === "New Season" || vendor.groups[0] === activeGroup,
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="storefront-page store-category-fashion">
      {/* Editorial Hero */}
      <section id="shop" className="relative">
        {vendor.cover ? (
          <img
            src={vendor.cover}
            alt={vendor.name}
            className="h-[88vh] min-h-[600px] w-full object-cover"
            width={1600}
            height={900}
          />
        ) : (
          <div className="h-[88vh] min-h-[600px] w-full bg-black" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, ${t.bg}55 0%, transparent 30%, ${t.bg}00 55%, ${t.bg}f2 100%)`,
          }}
        />

        <div className="absolute inset-x-0 top-0 mx-auto max-w-6xl px-5 pt-10 sm:px-8">
          <div
            className="flex items-center justify-between border-b pb-4 text-[10px] font-bold tracking-[0.3em] uppercase text-white/90"
          >
            <span>{vendor.location.split(",")[0]}</span>
            <span className="hidden sm:inline">{vendor.categoryLabel}</span>
            <span>{vendor.hours}</span>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 pb-16 sm:px-8">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <p
                className="text-[11px] font-bold tracking-[0.4em] uppercase"
                style={{ color: t.accent }}
              >
                {vendor.tagline?.split(" ").slice(0, 2).join(" ") || "Signature collection"}
              </p>
              <h1
                className="mt-5 text-[clamp(3rem,6vw,5rem)] leading-[0.88] font-black tracking-[-0.04em] text-white"
                style={{ fontFamily: t.heading }}
              >
                {vendor.name}
              </h1>
            </div>
            <div className="space-y-6">
              <p
                className="max-w-sm text-sm leading-relaxed text-white/75"
              >
                {vendor.about}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("collection")}
                  className="group inline-flex items-center gap-3 rounded-full px-8 py-4 text-[11px] font-bold tracking-[0.2em] uppercase transition hover:scale-105"
                  style={{
                    background: t.accent,
                    color: t.accentInk,
                  }}
                >
                  Shop the collection
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
                <StoreBadges vendor={vendor} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Ribbon */}
      <section
        id="collection"
        className="border-b"
        style={{ borderColor: t.line, background: t.bg }}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-8 overflow-x-auto px-5 py-5 sm:px-8 hide-scrollbar">
          <span
            className="shrink-0 text-[10px] font-bold tracking-[0.28em] uppercase"
            style={{ color: t.accent }}
          >
            Explore
          </span>
          <div className="h-4 w-px shrink-0" style={{ background: t.line }} />
          {vendor.groups.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setActiveGroup(g)}
              className="shrink-0 text-[11px] font-bold tracking-[0.18em] uppercase whitespace-nowrap transition"
              style={
                activeGroup === g
                  ? { color: t.ink, borderBottom: `2px solid ${t.accent}`, paddingBottom: 4 }
                  : { color: t.ink, opacity: 0.45 }
              }
            >
              {g}
            </button>
          ))}
        </div>
      </section>

      {/* Lookbook Grid */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div
          className="mb-10 flex items-end justify-between gap-6 border-b pb-6"
          style={{ borderColor: t.line }}
        >
          <div>
            <p
              className="text-[10px] font-bold tracking-[0.28em] uppercase"
              style={{ color: t.accent }}
            >
              Autumn / Winter
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
              The Collection
            </h2>
          </div>
          <span className="hidden text-[11px] font-bold tracking-[0.18em] uppercase opacity-45 sm:inline">
            {vendor.products.length} pieces
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {filteredProducts.map((p, i) => {
            const tall = i % 3 === 0;
            const wide = i % 7 === 3;
            return (
              <ItemLink
                key={p.id}
                vendor={vendor}
                product={p}
                className={
                  "group relative block " +
                  (tall ? "md:row-span-2 " : "") +
                  (wide ? "sm:col-span-2 md:col-span-1 " : "")
                }
              >
                <div
                  className="relative overflow-hidden rounded-2xl"
                >
                  <ItemArt
                    vendor={vendor}
                    seed={i}
                    className={
                      "w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] " +
                      (tall ? "h-[480px]" : wide ? "h-72" : "h-72 sm:h-80")
                    }
                    label={p.name}
                  />

                  {/* Quick add — revealed on hover */}
                  <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span
                      className="rounded-full px-4 py-2 text-[10px] font-bold tracking-[0.14em] uppercase shadow-lg backdrop-blur-md"
                      style={{ background: "#fff", color: "#000" }}
                    >
                      Quick view
                    </span>
                    <span
                      className="grid size-10 place-items-center rounded-full shadow-lg transition-transform hover:scale-105"
                      style={{ background: t.accent, color: t.accentInk }}
                    >
                      <Plus className="size-4" strokeWidth={2.5} />
                    </span>
                  </div>

                  {p.tag && (
                    <span
                      className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[9px] font-bold tracking-[0.14em] uppercase shadow-sm backdrop-blur-md"
                      style={{ background: t.accent, color: t.accentInk }}
                    >
                      {p.tag}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold tracking-[0.06em] uppercase">
                      {p.name}
                    </p>
                    <p className="mt-1 text-[11px] font-medium tracking-wide opacity-50">
                      {p.meta ?? p.group}
                    </p>
                  </div>
                  <span
                    className="shrink-0 text-[14px] font-bold tabular-nums"
                    style={{ color: t.accent }}
                  >
                    {naira(p.price)}
                  </span>
                </div>
              </ItemLink>
            );
          })}
        </div>
      </section>

      {/* House Info Panels */}
      <section
        className="border-y"
        style={{ borderColor: t.line, background: t.soft }}
      >
        <div
          className="mx-auto grid max-w-6xl gap-px overflow-hidden px-5 sm:grid-cols-3 sm:px-8"
          style={{ background: t.line }}
        >
          {[
            {
              eyebrow: "Atelier",
              title: "Visit the studio",
              body: `${vendor.location}\n${vendor.hours}`,
              icon: MapPin,
              id: "visit",
            },
            {
              eyebrow: "Shipping",
              title: "Delivered with care",
              body: vendor.delivery,
              icon: Truck,
              id: "shipping",
            },
            {
              eyebrow: "Made to measure",
              title: "Fitted to you",
              body: "Book a fitting appointment and we'll cut to your measurements. Two fittings included.",
              icon: Sparkles,
              cta: "Request a fitting",
              id: "fitting",
            },
          ].map((panel) => (
            <div
              key={panel.eyebrow}
              id={panel.id}
              className="p-8 sm:p-10"
              style={{ background: t.bg }}
            >
              <div className="flex items-center gap-2.5">
                <panel.icon
                  className="size-4"
                  strokeWidth={2.5}
                  style={{ color: t.accent }}
                />
                <p
                  className="text-[10px] font-bold tracking-[0.24em] uppercase"
                  style={{ color: t.accent }}
                >
                  {panel.eyebrow}
                </p>
              </div>
              <p className="mt-4 text-xl font-bold tracking-tight">
                {panel.title}
              </p>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed opacity-65">
                {panel.body}
              </p>
              {panel.cta && (
                <Link
                  to="/messages"
                  search={{ v: vendor.slug }}
                  className="group mt-5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] uppercase transition"
                  style={{ color: t.accent }}
                >
                  {panel.cta}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div
          className="relative overflow-hidden rounded-3xl p-10 sm:p-16"
          style={{ background: t.ink, color: t.bg }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(600px 400px at 90% 10%, ${t.accent}, transparent 60%)`,
            }}
          />
          <div className="relative grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <p
                className="text-[10px] font-bold tracking-[0.3em] uppercase"
                style={{ color: t.accent }}
              >
                The consultation
              </p>
              <h2
                className="mt-4 text-3xl leading-[1.05] font-bold tracking-tight sm:text-5xl"
                style={{ fontFamily: t.heading }}
              >
                Every piece begins
                <br />
                with a conversation.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed opacity-70">
                Visit the atelier for a private fitting. Two measurements, one moodboard, one
                garment cut exclusively for you.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <Link
                to="/messages"
                search={{ v: vendor.slug }}
                className="group inline-flex items-center gap-2 rounded-full px-8 py-4 text-[11px] font-bold tracking-[0.2em] uppercase transition hover:scale-105"
                style={{
                  background: t.accent,
                  color: t.accentInk,
                }}
              >
                Book a fitting
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/messages"
                search={{ v: vendor.slug }}
                className="text-[11px] font-bold tracking-[0.18em] uppercase underline-offset-4 opacity-70 hover:underline"
                style={{ color: t.bg }}
              >
                Chat with the atelier
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}