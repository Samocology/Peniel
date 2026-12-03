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
} from "lucide-react";
import { useState } from "react";
import { naira, reviews, type Vendor } from "@/lib/data";
import { GroupTabs, ItemArt, ItemLink, Price, StoreBadges } from "./store-kit";

/* ─────────────── 1. CINEMATIC — Dark premium restaurant ─────────────── */

export function CinematicStore({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  return (
    <div>
      {/* cinematic hero */}
      <section className="relative h-[72vh] min-h-[480px]">
        <img
          src={vendor.cover}
          alt={vendor.name}
          className="size-full object-cover"
          width={1600}
          height={900}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(105deg, ${t.bg}f5 0%, ${t.bg}a0 45%, ${t.bg}22 100%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <p
              className="text-[11px] font-semibold tracking-[0.28em] uppercase"
              style={{ color: t.accent }}
            >
              Fine dining · Since 2018
            </p>
            <p
              className="mt-6 max-w-xl text-[42px] leading-[1.05] sm:text-6xl"
              style={{ fontFamily: "var(--font-script)", color: t.ink }}
            >
              Bold Flavors.
              <br />
              Made with love.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed opacity-70" style={{ color: t.ink }}>
              Delicious meals crafted with the finest ingredients, cooked fresh every single day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/cart"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold tracking-wide transition hover:opacity-90"
                style={{ background: t.accent, color: t.accentInk, borderRadius: t.radius }}
              >
                Order now <ArrowRight className="size-4" />
              </Link>
              <button
                className="px-7 py-3.5 text-sm font-semibold tracking-wide transition hover:opacity-80"
                style={{
                  border: `1.5px solid ${t.ink}44`,
                  borderRadius: t.radius,
                  color: t.ink,
                }}
              >
                Reserve a table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* floating identity card */}
      <div className="mx-auto -mt-20 max-w-6xl px-4 sm:px-6">
        <div
          className="relative grid gap-6 border p-7 shadow-2xl sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center"
          style={{
            background: t.soft,
            borderColor: t.line,
            borderRadius: t.radius,
            color: t.ink,
          }}
        >
          <div
            className="grid size-20 place-items-center rounded-full border-[3px] text-xl font-bold tracking-tight"
            style={{
              borderColor: t.accent,
              background: t.bg,
              fontFamily: t.heading,
              color: t.accent,
            }}
          >
            {vendor.monogram}
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{vendor.name}</h1>
            <div className="mt-2.5">
              <StoreBadges vendor={vendor} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
              {["Restaurants", "Nigerian Cuisine", "Grills", "Catering"].map((c) => (
                <span
                  key={c}
                  className="rounded-full border px-2.5 py-1 opacity-75"
                  style={{ borderColor: t.line }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/cart"
              className="px-6 py-3 text-sm font-bold"
              style={{ background: t.accent, color: t.accentInk, borderRadius: t.radius }}
            >
              Order now
            </Link>
            <button
              className="border px-6 py-3 text-sm font-semibold opacity-80 transition hover:opacity-100"
              style={{ borderColor: t.line, borderRadius: t.radius }}
            >
              Book a table
            </button>
          </div>
        </div>
      </div>

      {/* menu + sidebar */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <GroupTabs vendor={vendor} />
          <h2 className="mt-10 mb-5 flex items-center gap-2.5 text-xl font-bold tracking-tight">
            <Flame className="size-5" strokeWidth={2.2} style={{ color: t.accent }} /> Popular items
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vendor.products.map((p, i) => (
              <ItemLink
                key={p.id}
                vendor={vendor}
                product={p}
                className="group overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  borderColor: t.line,
                  borderRadius: t.radius,
                  background: t.soft,
                }}
              >
                <div className="relative overflow-hidden">
                  <ItemArt
                    vendor={vendor}
                    seed={i}
                    className="h-40 w-full transition-transform duration-500 group-hover:scale-105"
                    label={p.name}
                  />
                  {p.tag && (
                    <span
                      className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide"
                      style={{ background: t.accent, color: t.accentInk }}
                    >
                      {p.tag}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-semibold leading-snug">{p.name}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed opacity-60">{p.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <Price value={p.price} vendor={vendor} />
                    <span
                      className="grid size-8 place-items-center rounded-full transition-transform group-hover:scale-110"
                      style={{ background: t.accent, color: t.accentInk }}
                    >
                      <Plus className="size-4" strokeWidth={2.5} />
                    </span>
                  </div>
                </div>
              </ItemLink>
            ))}
          </div>

          {/* promo strip */}
          <div
            className="mt-8 flex flex-wrap items-center gap-5 border p-6"
            style={{
              borderColor: t.accent + "44",
              background: `linear-gradient(90deg, ${t.accent}12, transparent)`,
              borderRadius: t.radius,
            }}
          >
            <div
              className="grid size-11 place-items-center rounded-full"
              style={{ background: t.accent + "1a" }}
            >
              <Gift className="size-5" style={{ color: t.accent }} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">Weekend special</p>
              <p className="mt-0.5 text-sm opacity-65">
                Get 10% off all orders above ₦15,000 this weekend only.
              </p>
            </div>
            <Link
              to="/cart"
              className="px-5 py-2.5 text-sm font-bold transition hover:opacity-90"
              style={{ background: t.accent, color: t.accentInk, borderRadius: t.radius }}
            >
              Order now
            </Link>
          </div>

          {/* testimonials */}
          <h2 className="mt-12 mb-5 text-xl font-bold tracking-tight">What customers are saying</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {reviews.slice(0, 2).map((r) => (
              <div
                key={r.name}
                className="border p-6"
                style={{ borderColor: t.line, borderRadius: t.radius }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="grid size-9 place-items-center rounded-full text-xs font-bold"
                    style={{ background: t.accent, color: t.accentInk }}
                  >
                    {r.name[0]}
                  </span>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <span className="ml-auto text-[11px] opacity-50">{r.when}</span>
                </div>
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star key={i} className="size-3.5" style={{ color: t.accent, fill: t.accent }} />
                  ))}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed opacity-70">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        <StoreSidebar vendor={vendor} />
      </div>

      {/* sticky cart bar */}
      <div className="sticky bottom-5 z-30 mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="flex items-center justify-between gap-4 p-4 shadow-2xl"
          style={{ background: t.accent, color: t.accentInk, borderRadius: t.radius }}
        >
          <div>
            <p className="text-sm font-bold">2 items in cart</p>
            <p className="text-xs opacity-75 tabular-nums">{naira(9000)}</p>
          </div>
          <Link
            to="/cart"
            className="rounded-lg bg-black/15 px-6 py-2.5 text-sm font-bold transition hover:bg-black/25"
          >
            View cart & checkout
          </Link>
        </div>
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
      value: "Chat in-app via Vendra — contact details stay private",
    },
    { icon: Truck, label: "Fulfilment", value: vendor.delivery },
  ];
  return (
    <aside className="space-y-4 self-start lg:sticky lg:top-24">
      <div className="border p-6" style={{ borderColor: t.line, borderRadius: t.radius }}>
        <p className="font-semibold tracking-tight">About {vendor.name}</p>
        <p className="mt-2.5 text-sm leading-relaxed opacity-65">{vendor.about}</p>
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
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wide"
            style={{ background: t.accent + "12", color: t.accent }}
          >
            <Sparkles className="size-3.5" strokeWidth={2.2} /> Signature experience
          </span>
          <h1 className="mt-6 text-[42px] leading-[1.05] font-bold tracking-tight sm:text-5xl">
            Tell us the dish.
            <br />
            <span style={{ color: t.accent }}>We measure everything.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed opacity-65">{vendor.about}</p>
          <div className="mt-7">
            <StoreBadges vendor={vendor} />
          </div>
        </div>

        {/* calculator card */}
        <div
          className="border p-7 shadow-xl"
          style={{ background: "#fff", borderColor: t.line, borderRadius: t.radius }}
        >
          <p className="text-lg font-bold tracking-tight">Build your meal kit</p>
          <div className="mt-5 space-y-5 text-sm">
            <div>
              <p className="mb-2.5 text-[10px] font-bold tracking-[0.18em] uppercase opacity-50">
                Dish
              </p>
              <div className="flex flex-wrap gap-2">
                {["Egusi Soup", "Efo Riro", "Jollof Rice", "Banga Soup"].map((d, i) => (
                  <span
                    key={d}
                    className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition"
                    style={
                      i === 0
                        ? { background: t.accent, color: t.accentInk, borderColor: t.accent }
                        : { borderColor: t.line }
                    }
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-[10px] font-bold tracking-[0.18em] uppercase opacity-50">
                People
              </p>
              <div className="flex items-center gap-3">
                <button
                  className="grid size-9 place-items-center rounded-full border transition hover:opacity-70"
                  style={{ borderColor: t.line }}
                >
                  <Minus className="size-4" />
                </button>
                <span className="flex items-center gap-2 text-lg font-bold tabular-nums">
                  <Users className="size-4 opacity-40" /> 6
                </span>
                <button
                  className="grid size-9 place-items-center rounded-full transition hover:opacity-90"
                  style={{ background: t.accent, color: t.accentInk }}
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-[10px] font-bold tracking-[0.18em] uppercase opacity-50">
                Protein
              </p>
              <div className="flex flex-wrap gap-2">
                {["Goat meat", "Beef", "Chicken", "Assorted", "None"].map((p, i) => (
                  <span
                    key={p}
                    className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition"
                    style={
                      i === 0
                        ? { background: t.accent, color: t.accentInk, borderColor: t.accent }
                        : { borderColor: t.line }
                    }
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t pt-5" style={{ borderColor: t.line }}>
              <p className="text-[10px] font-bold tracking-[0.18em] uppercase opacity-50">
                Your kit includes
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs opacity-70">
                {[
                  "Ground egusi 500g",
                  "Ugu leaves 2 bunches",
                  "Palm oil 500ml",
                  "Crayfish 200g",
                  "Goat meat 2kg",
                  "Pepper mix 1L",
                ].map((i) => (
                  <li key={i} className="flex gap-1.5">
                    <span style={{ color: t.accent }}>·</span> {i}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between border-t pt-5" style={{ borderColor: t.line }}>
              <div>
                <p className="text-[11px] opacity-50">Total for 6 people</p>
                <p className="mt-0.5 text-2xl font-bold tabular-nums" style={{ color: t.accent }}>
                  {naira(24500)}
                </p>
              </div>
              <Link
                to="/cart"
                className="px-6 py-3 text-sm font-bold transition hover:opacity-90"
                style={{ background: t.accent, color: t.accentInk, borderRadius: t.radius }}
              >
                Add to cart
              </Link>
            </div>
            <p className="text-[11px] leading-relaxed opacity-45">
              Includes cooking instructions and a step-by-step video.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden shadow-xl" style={{ borderRadius: t.radius }}>
          <img
            src={vendor.cover}
            alt={vendor.name}
            loading="lazy"
            className="h-60 w-full object-cover transition-transform duration-700 hover:scale-[1.02] sm:h-80"
            width={1600}
            height={900}
          />
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <GroupTabs vendor={vendor} />
          <div className="mt-8 space-y-10">
            {vendor.groups.map((g) => {
              const items = vendor.products.filter((p) => p.group === g);
              if (!items.length) return null;
              return (
                <div key={g}>
                  <h2 className="mb-4 text-lg font-bold tracking-tight">{g}</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {items.map((p, i) => (
                      <ItemLink
                        key={p.id}
                        vendor={vendor}
                        product={p}
                        className="group flex items-center gap-4 border p-3.5 transition-all hover:shadow-md"
                        style={{
                          borderColor: t.line,
                          borderRadius: t.radius,
                          background: "#fff",
                        }}
                      >
                        <ItemArt
                          vendor={vendor}
                          seed={i}
                          className="size-20 shrink-0 transition-transform group-hover:scale-105"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold">{p.name}</p>
                          <p className="line-clamp-2 text-xs leading-relaxed opacity-60">{p.desc}</p>
                          <div className="mt-1.5 flex items-center gap-2">
                            <Price value={p.price} vendor={vendor} />
                            {p.meta && (
                              <span className="text-[11px] opacity-45">{p.meta}</span>
                            )}
                          </div>
                        </div>
                        <span
                          className="grid size-9 shrink-0 place-items-center rounded-full transition-transform group-hover:scale-110"
                          style={{ background: t.accent, color: t.accentInk }}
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
    <div>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p
              className="text-[13px] font-semibold tracking-[0.22em] uppercase"
              style={{ color: t.accent }}
            >
              Beauty · Wellness · Glow
            </p>
            <p
              className="mt-5 text-5xl leading-[1.08] sm:text-6xl"
              style={{ fontFamily: "var(--font-script)", color: t.ink }}
            >
              Relax.
              <br />
              Refresh.
              <br />
              <span style={{ color: t.accent }}>Glow.</span>
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed opacity-65">{vendor.about}</p>
            <div className="mt-7">
              <StoreBadges vendor={vendor} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/cart"
                className="px-7 py-3.5 text-sm font-bold transition hover:opacity-90"
                style={{
                  background: t.accent,
                  color: t.accentInk,
                  borderRadius: "999px",
                }}
              >
                Book an appointment
              </Link>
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
            className="overflow-hidden shadow-2xl"
            style={{ borderRadius: "200px 200px 20px 20px" }}
          >
            <img
              src={vendor.cover}
              alt={vendor.name}
              className="h-96 w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              width={1600}
              height={900}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_330px]">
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
              Choose a service, pick your specialist and time.
            </p>
          </div>

          {/* ─── Premium service cards ─── */}
          <div className="space-y-14">
            {vendor.groups.map((g, giIndex) => {
              const items = vendor.products.filter((p) => p.group === g);
              if (!items.length) return null;
              return (
                <div key={g}>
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
                        {g}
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
                              className="h-40 w-full transition-transform duration-700 group-hover:scale-105 sm:h-28"
                              style={{ borderRadius: t.radius }}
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
                                <span
                                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium opacity-70"
                                  style={{ borderColor: t.line }}
                                >
                                  <Star
                                    className="size-3"
                                    style={{ color: t.accent, fill: t.accent }}
                                  />
                                  Top rated
                                </span>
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
                                Book
                                <ArrowRight className="size-3.5" strokeWidth={2.5} />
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

        <aside className="space-y-4 self-start lg:sticky lg:top-24">
          <div
            className="border p-6 shadow-lg"
            style={{ borderColor: t.line, borderRadius: t.radius, background: "#fff" }}
          >
            <p className="flex items-center gap-2 font-semibold">
              <CalendarCheck className="size-4" strokeWidth={2.2} style={{ color: t.accent }} />
              Available today
            </p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
              {["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"].map((s, i) => (
                <span
                  key={s}
                  className="cursor-pointer rounded-full border py-2.5 text-center font-medium transition hover:opacity-80"
                  style={
                    i === 3
                      ? { background: t.accent, color: t.accentInk, borderColor: t.accent }
                      : { borderColor: t.line }
                  }
                >
                  {s}
                </span>
              ))}
            </div>
            <p className="mt-5 text-[11px] leading-relaxed opacity-50">
              Specialists: Esther B., Joy N., Amaka T.
            </p>
            <Link
              to="/checkout"
              className="mt-5 block py-3.5 text-center text-sm font-bold transition hover:opacity-90"
              style={{ background: t.accent, color: t.accentInk, borderRadius: "999px" }}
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
    <div>
      {/* ─── Editorial hero ─── */}
      <section id="shop" className="relative">
        <img
          src={vendor.cover}
          alt={vendor.name}
          className="h-[88vh] min-h-[560px] w-full object-cover"
          width={1600}
          height={900}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, ${t.bg}55 0%, transparent 30%, ${t.bg}00 55%, ${t.bg}f2 100%)`,
          }}
        />

        {/* top ribbon */}
        <div className="absolute inset-x-0 top-0 mx-auto max-w-6xl px-4 pt-10 sm:px-6">
          <div
            className="flex items-center justify-between border-b pb-4 text-[10px] font-semibold tracking-[0.32em] uppercase"
            style={{ borderColor: t.ink + "33", color: t.ink }}
          >
            <span>Atelier · Victoria Island</span>
            <span className="hidden sm:inline">Collection Nº 26</span>
            <span>Est. 2018</span>
          </div>
        </div>

        {/* hero copy */}
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <p
                className="text-[11px] font-semibold tracking-[0.42em] uppercase"
                style={{ color: t.accent }}
              >
                Made to measure
              </p>
              <h1
                className="mt-5 text-[56px] leading-[0.88] font-bold tracking-[-0.04em] sm:text-[104px]"
                style={{ color: t.ink }}
              >
                KEMI&apos;S
                <br />
                COUTURE
              </h1>
            </div>
            <div className="space-y-6">
              <p
                className="max-w-sm text-sm leading-relaxed"
                style={{ color: t.ink, opacity: 0.72 }}
              >
                {vendor.about}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("collection")}
                  className="group inline-flex items-center gap-2.5 px-8 py-4 text-[11px] font-bold tracking-[0.2em] uppercase transition hover:opacity-90"
                  style={{
                    background: t.accent,
                    color: t.accentInk,
                    borderRadius: t.radius,
                  }}
                >
                  Shop the collection
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
                <StoreBadges vendor={vendor} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Category ribbon ─── */}
      <section
        id="collection"
        className="border-b"
        style={{ borderColor: t.line, background: t.bg }}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-8 overflow-x-auto px-4 py-5 sm:px-6 hide-scrollbar">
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
              className="shrink-0 text-[11px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap transition"
              style={
                activeGroup === g
                  ? { color: t.ink, borderBottom: `1.5px solid ${t.accent}`, paddingBottom: 4 }
                  : { color: t.ink, opacity: 0.45 }
              }
            >
              {g}
            </button>
          ))}
        </div>
      </section>

      {/* ─── Lookbook grid ─── */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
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
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              The Collection
            </h2>
          </div>
          <span className="hidden text-[11px] tracking-[0.18em] uppercase opacity-45 sm:inline">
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
                  className="relative overflow-hidden"
                  style={{ borderRadius: t.radius }}
                >
                  <ItemArt
                    vendor={vendor}
                    seed={i}
                    className={
                      "w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] " +
                      (tall ? "h-[480px]" : wide ? "h-72" : "h-72 sm:h-80")
                    }
                    label={p.name}
                  />

                  {/* quick add — revealed on hover */}
                  <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span
                      className="rounded-full px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] uppercase shadow-lg backdrop-blur-md"
                      style={{ background: t.bg + "e6", color: t.ink }}
                    >
                      Quick view
                    </span>
                    <span
                      className="grid size-9 place-items-center rounded-full shadow-lg transition-transform hover:scale-105"
                      style={{ background: t.accent, color: t.accentInk }}
                    >
                      <Plus className="size-4" strokeWidth={2.5} />
                    </span>
                  </div>

                  {/* tag chip */}
                  {p.tag && (
                    <span
                      className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[9px] font-bold tracking-[0.14em] uppercase shadow-sm backdrop-blur-md"
                      style={{ background: t.accent, color: t.accentInk }}
                    >
                      {p.tag}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold tracking-[0.08em] uppercase">
                      {p.name}
                    </p>
                    <p className="mt-1 text-[11px] tracking-wide opacity-50">
                      {p.meta ?? p.group}
                    </p>
                  </div>
                  <span
                    className="shrink-0 text-[13px] font-semibold tabular-nums"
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

      {/* ─── House info panels ─── */}
      <section
        className="border-y"
        style={{ borderColor: t.line, background: t.soft }}
      >
        <div
          className="mx-auto grid max-w-6xl gap-px overflow-hidden px-4 sm:grid-cols-3 sm:px-6"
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
              <div className="flex items-center gap-2">
                <panel.icon
                  className="size-3.5"
                  strokeWidth={2}
                  style={{ color: t.accent }}
                />
                <p
                  className="text-[10px] font-bold tracking-[0.26em] uppercase"
                  style={{ color: t.accent }}
                >
                  {panel.eyebrow}
                </p>
              </div>
              <p className="mt-4 text-lg font-bold tracking-tight">
                {panel.title}
              </p>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed opacity-65">
                {panel.body}
              </p>
              {panel.cta && (
                <Link
                  to="/messages"
                  search={{ v: vendor.slug }}
                  className="group mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition"
                  style={{ color: t.accent }}
                >
                  {panel.cta}
                  <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─── Appointment CTA ─── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div
          className="relative overflow-hidden p-10 sm:p-16"
          style={{ background: t.ink, color: t.bg, borderRadius: t.radius }}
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
              <p className="mt-4 max-w-md text-sm leading-relaxed opacity-70">
                Visit the atelier for a private fitting. Two measurements, one moodboard, one
                garment cut exclusively for you.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Link
                to="/messages"
                search={{ v: vendor.slug }}
                className="group inline-flex items-center gap-2 px-8 py-4 text-[11px] font-bold tracking-[0.2em] uppercase transition hover:opacity-90"
                style={{
                  background: t.accent,
                  color: t.accentInk,
                  borderRadius: t.radius,
                }}
              >
                Book a fitting
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/messages"
                search={{ v: vendor.slug }}
                className="text-[11px] font-semibold tracking-[0.18em] uppercase underline-offset-4 opacity-70 hover:underline"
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