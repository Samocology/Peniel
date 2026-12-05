import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Plus,
  Star,
  Truck,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  PackageCheck,
  Heart,
  ChevronRight,
  Zap,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { naira, type Product, type Vendor } from "@/lib/data";
import type { StoreTemplate } from "@/lib/templates";
import { ItemArt, ItemLink, StoreBadges } from "./store-kit";

type P = { vendor: Vendor; tpl: StoreTemplate };

const category = (v: Vendor) => {
  const value = `${v.categorySlug} ${v.categoryLabel} ${v.name}`.toLowerCase();
  if (/event|concert|ticket|festival|party/.test(value)) return "events";
  if (/gift|florist|flower|bouquet/.test(value)) return "gifts";
  if (/home.?service|cleaning|plumbing|repair|maintenance/.test(value)) return "services";
  if (/bar|lounge|night.?club|pub/.test(value)) return "nightlife";
  if (/grocery|market|supermarket/.test(value)) return "food";

  const byType: Partial<Record<Vendor["type"], string>> = {
    restaurant: "food",
    "fresh-food": "food",
    bakery: "food",
    beauty: "beauty",
    fashion: "fashion",
    hotel: "hospitality",
    electronics: "electronics",
  };
  if (byType[v.type]) return byType[v.type];
  if (/fashion|couture|cloth|apparel|boutique|wear|tailor/.test(value)) return "fashion";
  if (/beauty|salon|spa|makeup|nail|hair/.test(value)) return "beauty";
  if (/hotel|hospitality|resort|guest house/.test(value)) return "hospitality";
  if (/restaurant|food|kitchen|bakery|cafe|catering/.test(value)) return "food";
  if (/electronics|gadget|technology|tech hub|device/.test(value)) return "electronics";
  return "general";
};

const cta = (v: Vendor) => {
  const type = category(v);
  if (type === "food") return "Explore our menu";
  if (type === "beauty") return "Book an appointment";
  if (type === "services") return "Book a service";
  if (type === "hospitality") return "View rooms";
  if (type === "nightlife") return "Explore drinks";
  if (type === "events") return "Explore events";
  if (type === "gifts") return "Explore gifts";
  return "Explore collection";
};

function Eyebrow({ children, color }: { children: ReactNode; color: string }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color }}>
      {children}
    </p>
  );
}

function Heading({
  vendor,
  tpl,
  children,
  className = "",
  style,
}: {
  vendor: Vendor;
  tpl: StoreTemplate;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <h1
      className={[
        "font-semibold leading-[1.04] tracking-[-0.055em]",
        tpl.caps ? "uppercase tracking-[-0.035em]" : "",
        className,
      ].join(" ")}
      style={{ fontFamily: vendor.theme.heading, ...style }}
    >
      {children}
    </h1>
  );
}

function Button({
  vendor,
  children,
  ghost = false,
  href = "#catalogue",
}: {
  vendor: Vendor;
  children: ReactNode;
  ghost?: boolean;
  href?: string;
}) {
  const th = vendor.theme;

  return (
    <a
      href={href}
      className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-6 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
      style={
        ghost
          ? {
              border: `1px solid ${th.line}`,
              color: th.ink,
              background: "transparent",
            }
          : {
              background: th.accent,
              color: th.accentInk,
              boxShadow: `0 8px 25px -12px ${th.accent}`,
            }
      }
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function StoreMeta({ vendor }: { vendor: Vendor }) {
  const th = vendor.theme;

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs">
      <span className="inline-flex items-center gap-2 opacity-65">
        <MapPin className="size-3.5" style={{ color: th.accent }} />
        {vendor.location}
      </span>
      <span className="inline-flex items-center gap-2 opacity-65">
        <Clock className="size-3.5" style={{ color: th.accent }} />
        {vendor.hours}
      </span>
    </div>
  );
}

function HeroProof({ vendor }: { vendor: Vendor }) {
  const th = vendor.theme;
  const rating = Number(vendor.rating);
  const reviewCount = Number(vendor.reviews);
  const hasReviews = Number.isFinite(rating) && rating > 0 && Number.isFinite(reviewCount) && reviewCount > 0;
  const orderLabel = String(vendor.orders ?? "").trim();
  const hasOrders = Boolean(orderLabel) && !/^new on peniel$/i.test(orderLabel) && !/^0(?:\s|$)/.test(orderLabel);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span
        className="inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-2 text-xs"
        style={{ borderColor: th.line, background: `${th.soft}cc` }}
      >
        <Star className="size-3.5 shrink-0" fill={hasReviews ? th.accent : "none"} stroke={th.accent} />
        {hasReviews ? (
          <>
            <span className="font-semibold tabular-nums">{rating.toFixed(1)}</span>
            <span className="opacity-65">{reviewCount} {reviewCount === 1 ? "review" : "reviews"}</span>
          </>
        ) : (
          <>
            <span className="font-semibold">New on Peniel</span>
            <span className="opacity-65">· Be the first to review</span>
          </>
        )}
      </span>
      {hasOrders && (
        <span
          className="inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium"
          style={{ borderColor: th.line, background: `${th.soft}cc` }}
        >
          <PackageCheck className="size-3.5 shrink-0" style={{ color: th.accent }} />
          {orderLabel}
        </span>
      )}
    </div>
  );
}

function HeroVerified({ vendor }: { vendor: Vendor }) {
  if (!vendor.verified) return null;
  const th = vendor.theme;
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[11px] font-semibold"
      style={{ borderColor: `${th.accent}55`, background: `${th.accent}12`, color: th.accent }}
    >
      <ShieldCheck className="size-3.5" />
      Verified business
    </span>
  );
}

/* ───────────────── HERO ───────────────── */

function HeroBlock({ vendor: v, tpl }: P) {
  const th = v.theme;
  const type = category(v);

  const heroImage = v.cover ? (
    <img
      src={v.cover}
      alt={`${v.name} storefront`}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      width={1600}
      height={1400}
      fetchPriority="high"
    />
  ) : (
    <div
      className="store-cover-placeholder flex h-full w-full items-center justify-center"
      style={{
        background: `radial-gradient(circle at 70% 20%, ${th.accent}25, transparent 42%), linear-gradient(145deg, ${th.soft}, ${th.bg})`,
      }}
    >
      <span
        className="grid size-24 place-items-center rounded-[2rem] border text-3xl font-semibold"
        style={{
          color: th.accent,
          borderColor: `${th.accent}25`,
          background: `${th.bg}cc`,
          fontFamily: th.heading,
        }}
      >
        {v.monogram}
      </span>
    </div>
  );

  const hasReviews = Number(v.reviews) > 0 && Number(v.rating) > 0;
  const rating = Number(v.rating);
  const reviewCount = Number(v.reviews);

  switch (tpl.hero) {
    /* CENTERED – clean, balanced, editorial feel */
    case "centered": {
      return (
        <section className="store-hero store-hero-centered mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
          <div className="mx-auto mb-8 grid size-14 place-items-center rounded-2xl" style={{ background: th.accent, color: th.accentInk }}>
            {v.logo ? (
              <img src={v.logo} alt="" className="h-10 w-auto object-contain" />
            ) : (
              <span style={{ fontFamily: th.heading }}>{v.monogram}</span>
            )}
          </div>

          <Eyebrow color={th.accent}>{v.categoryLabel}</Eyebrow>

          <Heading vendor={v} tpl={tpl} className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            {v.name}
          </Heading>

          {v.tagline && (
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed opacity-70 sm:text-lg">
              {v.tagline}
            </p>
          )}

          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <div
                className="inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm"
                style={{ borderColor: th.line, background: `${th.soft}cc` }}
              >
                <Star className="size-4 shrink-0" fill={hasReviews ? th.accent : "none"} stroke={th.accent} />
                {hasReviews ? (
                  <>
                    <span className="font-semibold tabular-nums">{rating.toFixed(1)}</span>
                    <span className="opacity-60">{reviewCount} {reviewCount === 1 ? "review" : "reviews"}</span>
                  </>
                ) : (
                  <>
                    <span className="font-medium">New on Peniel</span>
                    <span className="opacity-60">· Be the first to review</span>
                  </>
                )}
              </div>
              {v.verified && (
                <HeroVerified vendor={v} />
              )}
            </div>
            <Button vendor={v}>{cta(v)}</Button>
          </div>

          <div className="group mt-12 overflow-hidden rounded-[1.5rem]">
            <div className="aspect-[16/9] max-h-[520px]">{heroImage}</div>
          </div>
        </section>
      );
    }

    /* BANNER – immersive, full-width, cinematic */
    case "banner": {
      return (
        <section className="store-hero store-hero-banner relative isolate min-h-[65vh] overflow-hidden sm:min-h-[75vh]">
          <div className="absolute inset-0 -z-10 scale-[1.02]">{heroImage}</div>

          <div
            className="absolute inset-0 -z-10"
            style={{
              background: `linear-gradient(180deg, ${th.bg}10 0%, ${th.bg}40 35%, ${th.bg}85 65%, ${th.bg} 100%)`,
            }}
          />

          <div
            className="absolute inset-0 -z-10"
            style={{
              background: `radial-gradient(ellipse at 30% 40%, ${th.accent}12 0%, transparent 55%)`,
            }}
          />

          <div className="relative mx-auto flex min-h-[65vh] max-w-7xl flex-col justify-end px-5 py-16 sm:min-h-[75vh] sm:px-8 sm:py-24 lg:px-12">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase backdrop-blur-sm"
                  style={{ borderColor: `${th.accent}35`, background: `${th.bg}80`, color: th.ink }}
                >
                  <span className="size-1.5 rounded-full" style={{ background: th.accent }} />
                  {v.categoryLabel}
                </span>
                {hasReviews && (
                  <span className="inline-flex items-center gap-1.5 text-sm opacity-85">
                    <Star className="size-4 fill-amber-300 text-amber-300" />
                    <strong>{rating.toFixed(1)}</strong>
                    <span className="opacity-70">{reviewCount} {reviewCount === 1 ? "review" : "reviews"}</span>
                  </span>
                )}
              </div>

              <Heading
                vendor={v}
                tpl={tpl}
                className="mt-5 max-w-2xl text-[clamp(2.8rem,5.5vw,5rem)] font-medium leading-[1.0] tracking-[-0.03em]"
              >
                {v.name}
              </Heading>

              {v.tagline && (
                <p className="mt-4 max-w-xl text-base leading-relaxed opacity-80 sm:text-lg">
                  {v.tagline}
                </p>
              )}

              {v.about && v.about !== v.tagline && (
                <p className="mt-4 max-w-xl text-sm leading-7 opacity-65 sm:text-base">
                  {v.about}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button vendor={v}>{cta(v)}</Button>
                <HeroProof vendor={v} />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 border-t pt-6" style={{ borderColor: `${th.line}40` }}>
                <HeroVerified vendor={v} />
                {v.location && (
                  <span className="inline-flex items-center gap-1.5 text-sm opacity-70">
                    <MapPin className="size-4" style={{ color: th.accent }} />
                    {v.location.split(",")[0]}
                  </span>
                )}
                {v.hours && (
                  <span className="inline-flex items-center gap-1.5 text-sm opacity-70">
                    <Clock className="size-4" style={{ color: th.accent }} />
                    {v.hours.split(".")[0]}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 h-20"
            style={{ background: `linear-gradient(to top, ${th.bg}, transparent)` }}
          />
        </section>
      );
    }

    /* POSTER – bold, graphic, high contrast */
    case "poster": {
      return (
        <section
          className="store-hero store-hero-poster relative overflow-hidden pt-12"
          style={{ background: th.bg }}
        >
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
            <div
              className="grid items-stretch gap-0 overflow-hidden rounded-[1.5rem] md:grid-cols-[1.15fr_0.85fr]"
              style={{ background: th.soft }}
            >
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <div
                  className="mb-3 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                  style={{ background: th.accent, color: th.accentInk }}
                >
                  {v.categoryLabel}
                </div>

                <Heading
                  vendor={v}
                  tpl={tpl}
                  className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
                >
                  {v.name}
                </Heading>

                {v.tagline && (
                  <p className="mt-3 max-w-md text-base font-medium leading-relaxed opacity-85 sm:text-lg">
                    {v.tagline}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <HeroProof vendor={v} />
                  <HeroVerified vendor={v} />
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button vendor={v}>{cta(v)}</Button>
                  <Button vendor={v} ghost href="#catalogue">
                    Browse all
                  </Button>
                </div>
              </div>

              <div className="group relative min-h-[280px] overflow-hidden md:min-h-[420px]">
                {heroImage}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to right, ${th.soft} 0%, transparent 35%)`,
                  }}
                />
                <div className="absolute bottom-4 right-4 rounded-xl px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider" style={{ background: th.accent, color: th.accentInk }}>
                  {type === "food" ? "View menu" : "Shop now"}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    /* MINIMAL – refined, spacious, sophisticated */
    case "minimal": {
      return (
        <section
          className="store-hero store-hero-minimal mx-auto max-w-6xl px-4 pb-14 pt-20 border-b sm:px-6 sm:pb-22 sm:pt-26"
          style={{ borderColor: th.line }}
        >
          <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <Eyebrow color={th.accent}>{v.categoryLabel}</Eyebrow>

              <Heading vendor={v} tpl={tpl} className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-6xl">
                {v.name}
              </Heading>

              <p className="mt-4 max-w-xl text-sm leading-7 opacity-65 sm:text-base">{v.about || v.tagline}</p>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end md:w-fit">
              <HeroProof vendor={v} />
              <HeroVerified vendor={v} />
              <Button vendor={v}>{cta(v)}</Button>
            </div>
          </div>

          <div className="group mt-10 overflow-hidden rounded-[1.5rem]">
            <div className="aspect-[16/7] max-h-[380px]">{heroImage}</div>
          </div>
        </section>
      );
    }

    /* MAGAZINE – editorial, asymmetric, content-forward */
    case "magazine": {
      return (
        <section className="store-hero store-hero-magazine mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div
            className="flex items-center justify-between border-y py-3 text-[9px] font-semibold uppercase tracking-[0.18em] opacity-50"
            style={{ borderColor: th.line }}
          >
            <span>{v.categoryLabel}</span>
            <span className="hidden sm:inline">Peniel feature</span>
            <span>{v.location.split(",")[0]}</span>
          </div>

          <Heading vendor={v} tpl={tpl} className="mt-8 text-center text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-7xl">
            {v.name}
          </Heading>

          <div className="mt-10 grid items-center gap-8 md:grid-cols-[0.85fr_1.4fr_0.85fr]">
            <div className="order-2 md:order-1">
              <p className="text-sm leading-8 opacity-65">{v.about}</p>
            </div>

            <div className="order-1 md:order-2 group overflow-hidden rounded-[1.5rem]">
              <div className="aspect-[4/3]">{heroImage}</div>
            </div>

            <div className="order-3 md:order-3 flex flex-col items-start gap-4">
              {v.tagline && (
                <p className="text-xl leading-tight" style={{ fontFamily: th.heading, fontWeight: 500 }}>
                  {v.tagline}
                </p>
              )}
              <HeroProof vendor={v} />
              <HeroVerified vendor={v} />
              <Button vendor={v}>{cta(v)}</Button>
            </div>
          </div>
        </section>
      );
    }

    /* MARQUEE – dynamic, energetic, street-style */
    case "marquee": {
      const marqueeStyle = {
        animation: "marquee 20s linear infinite",
        WebkitAnimation: "marquee 20s linear infinite",
      } as React.CSSProperties;

      return (
        <>
          <div
            className="overflow-hidden border-y py-2.5"
            style={{
              background: th.soft,
              color: th.ink,
              borderColor: th.line,
            }}
          >
            <div className="whitespace-nowrap text-center text-[8px] font-semibold uppercase tracking-[0.22em]" style={marqueeStyle}>
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="mx-6" style={{ color: th.accent }}>
                  {v.tagline} <span>◆</span> {v.categoryLabel} <span>◆</span>
                </span>
              ))}
            </div>
          </div>

          <section className="store-hero store-hero-marquee mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-18 md:grid-cols-[1fr_1.1fr]">
            <div>
              <Eyebrow color={th.accent}>{v.categoryLabel}</Eyebrow>

              <Heading vendor={v} tpl={tpl} className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-6xl">
                {v.name}
              </Heading>

              {v.tagline && (
                <p className="mt-4 max-w-md text-sm leading-7 opacity-65 sm:text-base">
                  {v.tagline}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3">
                <HeroProof vendor={v} />
                <HeroVerified vendor={v} />
                <Button vendor={v}>{cta(v)}</Button>
              </div>
            </div>

            <div className="group overflow-hidden rounded-[1.5rem]">
              <div className="aspect-[5/4]">{heroImage}</div>
            </div>
          </section>

          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          ` }} />
        </>
      );
    }

    /* SPLIT – classic two-column, balanced composition */
    case "split":
    default: {
      return (
        <section className="store-hero store-hero-split mx-auto grid max-w-7xl items-center gap-8 px-4 pb-16 pt-20 sm:gap-10 sm:px-6 sm:pb-24 sm:pt-24 md:grid-cols-2 md:gap-14">
          <div className="order-2 md:order-1">
            <div
              className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]"
              style={{ background: `${th.accent}12`, color: th.accent }}
            >
              <span className="size-1.5 rounded-full" style={{ background: th.accent }} />
              {v.categoryLabel}
            </div>

            <Heading
              vendor={v}
              tpl={tpl}
              className="max-w-xl text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
            >
              {v.name}
            </Heading>

            {v.tagline && (
              <p className="mt-5 max-w-lg text-base leading-relaxed opacity-65 sm:text-lg">
                {v.tagline}
              </p>
            )}

            <div className="mt-5"><StoreMeta vendor={v} /></div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <HeroProof vendor={v} />
              <HeroVerified vendor={v} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button vendor={v}>{cta(v)}</Button>
              <Button vendor={v} ghost href="#catalogue">
                Browse all
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t pt-5" style={{ borderColor: `${th.line}40` }}>
              {hasReviews ? (
                <>
                  <div className="flex items-center gap-2">
                    <p className="text-[9px] font-semibold uppercase tracking-widest opacity-50">Customer rating</p>
                    <p className="text-2xl font-semibold tabular-nums">{rating.toFixed(1)}<span className="ml-1 text-xs opacity-45">/ 5.0</span></p>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="size-3.5" fill={n <= Math.round(rating) ? th.accent : "transparent"} stroke={th.accent} />
                    ))}
                  </div>
                  <p className="text-[10px] opacity-50">Based on {reviewCount} {reviewCount === 1 ? "review" : "reviews"}</p>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium">New on Peniel</p>
                  <p className="text-[10px] opacity-60">Be the first to leave a review</p>
                </>
              )}
            </div>
          </div>

          <div className="group relative order-1 md:order-2">
            <div
              className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]"
              style={{ background: th.soft }}
            >
              <div className="aspect-[4/5] sm:aspect-[3/4]">{heroImage}</div>
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${th.bg}35, transparent 45%)` }} />
            </div>

            <div
              className="absolute -bottom-5 -left-3 rounded-xl border p-3.5 backdrop-blur-sm sm:-left-6 sm:w-[260px]"
              style={{ background: `${th.bg}f0`, borderColor: th.line }}
            >
              {hasReviews ? (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-widest opacity-50">Customer rating</p>
                      <p className="mt-1 text-2xl font-semibold tabular-nums">{rating.toFixed(1)}<span className="ml-1 text-xs opacity-45">/ 5.0</span></p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="size-3" fill={n <= Math.round(rating) ? th.accent : "transparent"} stroke={th.accent} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-[10px] opacity-50">Based on {reviewCount} {reviewCount === 1 ? "review" : "reviews"}</p>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium">New on Peniel</p>
                  <p className="mt-1 text-[10px] opacity-60">Be the first to leave a review</p>
                </>
              )}
            </div>
          </div>
        </section>
      );
    }
  }
}

/* ───────────────── PRODUCT CARDS ───────────────── */

type CardKind = "editorial" | "menu" | "spec" | "stay" | "treatment" | "standard";

/** Each business category gets its own card language, so a fashion lookbook never reads like a restaurant menu. */
function cardKind(v: Vendor): CardKind {
  const type = category(v);
  if (type === "fashion") return "editorial";
  if (type === "food" || type === "nightlife") return "menu";
  if (type === "electronics") return "spec";
  if (type === "hospitality") return "stay";
  if (type === "beauty") return "treatment";
  return "standard";
}

const CARD_ACTION: Record<CardKind, string> = {
  editorial: "Shop",
  menu: "View item",
  spec: "View details",
  stay: "View room",
  treatment: "View",
  standard: "View item",
};

function ProductCard({
  vendor: v,
  product: p,
  index,
  tall = false,
  tpl,
}: {
  vendor: Vendor;
  product: Product;
  index: number;
  tall?: boolean;
  tpl?: StoreTemplate;
}) {
  const th = v.theme;
  const kind = cardKind(v);
  const editorial = kind === "editorial";
  const spec = kind === "spec";
  const stay = kind === "stay";
  const treatment = kind === "treatment";

  const isCinematic = tpl?.id === "cinematic";
  const isGardenFresh = tpl?.id === "garden-fresh";
  const isBurgerBarn = tpl?.id === "burger-barn";

  const templateShape = isCinematic
    ? "rounded-[1.75rem] border"
    : isGardenFresh
      ? "rounded-[1.4rem] border"
      : isBurgerBarn
        ? "rounded-xl border-2"
        : null;
  const shape =
    templateShape ??
    (editorial
      ? "rounded-none"
      : spec
        ? "rounded-md border"
        : treatment
          ? "rounded-[1.5rem] border"
          : "rounded-2xl border");

  const cardClass = [
    "store-product-card group block overflow-hidden transition-all duration-300",
    shape,
    isCinematic
      ? "hover:-translate-y-2 hover:shadow-2xl"
      : editorial
        ? ""
        : "hover:-translate-y-1 hover:shadow-xl",
  ].join(" ");

  const mediaAspect = editorial
    ? "aspect-[4/5]"
    : spec
      ? "aspect-square"
      : stay
        ? "aspect-[16/10]"
        : treatment
          ? "aspect-[5/4]"
          : tall
            ? "aspect-[3/4]"
            : "aspect-[4/3]";

  return (
    <ItemLink
      vendor={v}
      product={p}
      className={cardClass}
      style={{
        borderColor: editorial ? "transparent" : th.line,
        background: editorial ? "transparent" : th.bg,
      }}
    >
      <div className="store-product-media relative overflow-hidden">
        <ItemArt
          vendor={v}
          seed={index}
          label={p.name}
          image={p.images?.[0]}
          className={[mediaAspect, "w-full transition-transform duration-700 group-hover:scale-[1.04]"].join(" ")}
        />

        {p.tag && (
          <span
            className="absolute left-3 top-3 rounded-full px-3 py-1.5 text-[8px] font-bold uppercase tracking-wider"
            style={{
              background: th.bg,
              color: th.ink,
              border: `1px solid ${th.line}`,
            }}
          >
            {p.tag}
          </span>
        )}

        {spec && p.group && (
          <span
            className="absolute bottom-3 left-3 rounded-sm border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider backdrop-blur-md"
            style={{
              background: th.bg,
              color: th.ink,
              borderColor: th.line,
            }}
          >
            {p.group}
          </span>
        )}

        {!editorial && (
          <span
            className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full shadow-lg transition-all duration-300 group-hover:scale-110"
            style={{
              background: th.accent,
              color: th.accentInk,
            }}
          >
            <ArrowUpRight className="size-4" />
          </span>
        )}
      </div>

      <div
        className={[
          "store-product-copy flex min-h-[120px] flex-col justify-between",
          editorial ? "pb-1 pt-4" : "p-3 sm:p-4 lg:p-5",
        ].join(" ")}
      >
        <div>
          {(editorial || stay) && p.group && (
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] opacity-45">{p.group}</p>
          )}

          <p
            className={[
              "truncate tracking-tight",
              editorial
                ? "mt-1.5 text-base font-medium sm:text-lg"
                : "text-sm font-semibold sm:text-base lg:text-[15px]",
            ].join(" ")}
            style={editorial ? { fontFamily: th.heading } : undefined}
          >
            {p.name}
          </p>

          {p.desc && !editorial && (
            <p
              className={[
                "mt-1.5 text-xs leading-5 opacity-50",
                spec ? "line-clamp-2 font-mono" : "line-clamp-2 sm:line-clamp-3",
              ].join(" ")}
            >
              {p.desc}
            </p>
          )}

          {treatment && p.meta && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] opacity-55">
              <Clock className="size-3" />
              {p.meta}
            </p>
          )}
        </div>

        <div
          className={["mt-3 flex items-center justify-between gap-2 pt-2", editorial ? "" : "border-t"].join(" ")}
          style={editorial ? undefined : { borderColor: th.line }}
        >
          <p
            className="text-sm font-bold tabular-nums sm:text-base"
            style={{ color: editorial ? th.ink : th.accent }}
          >
            {naira(p.price)}
          </p>
          <span
            className={[
              "text-[9px] font-medium uppercase tracking-wider opacity-40 sm:text-[10px]",
              editorial ? "underline underline-offset-4 opacity-70" : "",
            ].join(" ")}
          >
            {CARD_ACTION[kind]}
          </span>
        </div>
      </div>
    </ItemLink>
  );
}

/* ───────────────── SPOTLIGHT ───────────────── */

/** A lone product gets a full-width feature instead of one small card stranded on a wide grid. */
function SpotlightProduct({ vendor: v, product: p }: { vendor: Vendor; product: Product }) {
  const th = v.theme;
  const action = CARD_ACTION[cardKind(v)];

  return (
    <ItemLink
      vendor={v}
      product={p}
      className="group grid overflow-hidden rounded-3xl border transition-all duration-500 hover:shadow-2xl md:grid-cols-[1.2fr_1fr]"
      style={{ borderColor: th.line, background: th.bg }}
    >
      <div className="store-product-media relative overflow-hidden">
        <ItemArt
          vendor={v}
          seed={0}
          label={p.name}
          image={p.images?.[0]}
          className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-[1.03] md:aspect-auto md:h-full md:min-h-[460px]"
        />
        {p.tag && (
          <span
            className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider"
            style={{ background: th.bg, color: th.ink, border: `1px solid ${th.line}` }}
          >
            {p.tag}
          </span>
        )}
      </div>

      <div className="flex flex-col justify-between gap-10 p-6 sm:p-10 lg:p-14">
        <div>
          {p.group && <Eyebrow color={th.accent}>{p.group}</Eyebrow>}
          <h3
            className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] lg:text-5xl"
            style={{ fontFamily: th.heading }}
          >
            {p.name}
          </h3>
          {p.desc && <p className="mt-5 max-w-md text-sm leading-7 opacity-65 lg:text-base">{p.desc}</p>}
          {p.meta && (
            <p className="mt-6 inline-flex items-center gap-2 text-xs opacity-55">
              <Clock className="size-3.5" />
              {p.meta}
            </p>
          )}
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-6 border-t pt-7"
          style={{ borderColor: th.line }}
        >
          <p className="text-2xl font-bold tabular-nums lg:text-3xl" style={{ color: th.accent }}>
            {naira(p.price)}
          </p>
          <span
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 group-hover:translate-x-1"
            style={{ background: th.accent, color: th.accentInk }}
          >
            {action}
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </ItemLink>
  );
}

/* ───────────────── CATALOGUE ───────────────── */

function CatalogBlock({ vendor: v, tpl }: P) {
  const items = v.products;
  const th = v.theme;
  const type = category(v);

  if (items.length === 0) {
    return (
      <div
        className="rounded-3xl border border-dashed px-6 py-14 text-center sm:py-20"
        style={{ borderColor: th.line, background: th.soft }}
      >
        <span
          className="mx-auto grid size-14 place-items-center rounded-2xl"
          style={{ background: th.bg, color: th.accent }}
        >
          <PackageCheck className="size-6" />
        </span>
        <h3 className="mt-5 text-lg font-semibold" style={{ fontFamily: th.heading }}>
          The collection is being prepared
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 opacity-60">
          Please check back soon or contact {v.name} for more information.
        </p>
      </div>
    );
  }

  const [onlyItem] = items;
  if (items.length === 1 && onlyItem && tpl.catalog !== "list") {
    return <SpotlightProduct vendor={v} product={onlyItem} />;
  }

  switch (tpl.catalog) {
    case "list":
      return (
        <div className="space-y-8 sm:space-y-12">
          {v.groups.map((group, groupIndex) => {
            const groupItems = items.filter((p) => p.group === group);
            if (!groupItems.length) return null;

            return (
              <div key={group}>
                <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
                  <div>
                    <Eyebrow color={th.accent}>
                      {String(groupIndex + 1).padStart(2, "0")} / COLLECTION
                    </Eyebrow>
                    <h3
                      className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl"
                      style={{ fontFamily: th.heading }}
                    >
                      {group}
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider opacity-45 sm:pb-1">
                    {groupItems.length} {groupItems.length === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="mb-4 h-px" style={{ background: th.line }} />

                <div className="space-y-3" role="list">
                  {groupItems.map((p, i) => (
                    <ItemLink
                      key={p.id}
                      vendor={v}
                      product={p}
                      className="group flex overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-xl"
                      style={{
                        borderColor: th.line,
                        background: th.bg,
                      }}
                    >
                      <div
                        className="relative shrink-0 overflow-hidden bg-muted transition-transform duration-500 group-hover:scale-[1.02]"
                        style={{ width: "100%", minHeight: "120px" }}
                      >
                        <ItemArt
                          vendor={v}
                          seed={i + groupIndex * 3}
                          label={p.name}
                          image={p.images?.[0]}
                          className="absolute inset-0 size-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
                        {p.tag && (
                          <span
                            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider"
                            style={{
                              background: th.accent,
                              color: th.accentInk,
                            }}
                          >
                            {p.tag}
                          </span>
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-5">
                        <div className="min-w-0 flex-1 space-y-2">
                          <h4 className="text-base font-semibold tracking-tight sm:text-lg truncate">{p.name}</h4>

                          {p.desc && (
                            <p className="line-clamp-2 text-sm leading-5 opacity-60 sm:line-clamp-3">
                              {p.desc}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-2 text-[11px] opacity-50">
                            {p.meta && (
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="size-3" />
                                {p.meta}
                              </span>
                            )}
                            {p.group && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5" style={{ borderColor: th.line }}>
                                {p.group}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end">
                          <div className="text-right">
                            <p className="text-[10px] uppercase tracking-wider opacity-40 sm:hidden">Price</p>
                            <p
                              className="mt-0.5 text-lg font-bold tabular-nums"
                              style={{ color: th.accent }}
                            >
                              {naira(p.price)}
                            </p>
                          </div>
                          <span
                            className="grid size-10 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110"
                            style={{
                              background: th.accent,
                              color: th.accentInk,
                            }}
                          >
                            <ArrowUpRight className="size-4" />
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
      );

    case "masonry":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 [&>*:nth-child(3n+1)]:lg:row-span-2 [&>*:nth-child(3n+2)]:lg:col-span-2 [&>*:nth-child(3n+3)]:lg:row-span-2">
          {items.map((p, i) => (
            <div key={p.id} className="min-h-[220px] sm:min-h-[240px] lg:min-h-[260px]">
              <ProductCard vendor={v} product={p} index={i} tall />
            </div>
          ))}
        </div>
      );

    case "rail":
      return (
        <div className="space-y-10">
          {v.groups.map((group) => {
            const groupItems = items.filter((p) => p.group === group);
            if (!groupItems.length) return null;

            return (
              <div key={group}>
                <div className="mb-4 flex items-baseline justify-between">
                  <h3
                    className="text-xl font-semibold tracking-tight"
                    style={{ fontFamily: th.heading }}
                  >
                    {group}
                  </h3>
                  <span className="text-[10px] uppercase tracking-wider opacity-45">
                    {groupItems.length} items
                  </span>
                </div>

                <div className="hide-scrollbar flex snap-x gap-3 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
                  {groupItems.map((p, i) => (
                    <div
                      key={p.id}
                      className="w-full shrink-0 snap-start sm:w-64 md:w-72 lg:w-80 min-w-[200px] sm:min-w-[240px]"
                    >
                      <ProductCard vendor={v} product={p} index={i} />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      );

    case "board":
      return (
        <div
          className="grid gap-4 sm:gap-6 lg:gap-x-12 lg:gap-y-10 rounded-2xl border p-4 sm:p-6 lg:p-10"
          style={{
            background: th.soft,
            borderColor: th.line,
          }}
        >
          {v.groups.map((group) => {
            const groupItems = items.filter((p) => p.group === group);
            if (!groupItems.length) return null;

            return (
              <div key={group}>
                <h3
                  className="mb-3 border-b pb-3 text-base font-semibold sm:text-lg"
                  style={{ fontFamily: th.heading, borderColor: th.accent }}
                >
                  {group}
                </h3>
                <div className="space-y-3">
                  {groupItems.map((p) => (
                    <ItemLink
                      key={p.id}
                      vendor={v}
                      product={p}
                      className="flex items-baseline gap-2 text-sm transition-opacity hover:opacity-65"
                    >
                      <span className="font-medium truncate">{p.name}</span>
                      <span className="flex-1 border-b border-dotted opacity-30" />
                      <span className="font-semibold tabular-nums whitespace-nowrap">{naira(p.price)}</span>
                    </ItemLink>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      );

    case "bento":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-4 md:auto-rows-[200px] lg:auto-rows-[240px] [&>*:nth-child(1)]:col-span-2 [&>*:nth-child(1)]:md:row-span-2 [&>*:nth-child(1)]:lg:row-span-2 [&>*:nth-child(4)]:col-span-2 [&>*:nth-child(4)]:md:row-span-1">
          {items.map((p, i) => (
            <ItemLink
              key={p.id}
              vendor={v}
              product={p}
              className={[
                "group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 min-h-[180px] sm:min-h-[200px] md:min-h-[200px] lg:min-h-[240px]",
              ].join(" ")}
              style={{
                background: i % 2 === 0 ? th.soft : th.accent,
                color: i % 2 === 0 ? th.ink : th.accentInk,
              }}
            >
              <ItemArt
                vendor={v}
                seed={i}
                label={p.name}
                image={p.images?.[0]}
                className="absolute inset-0 size-full opacity-35 transition-transform duration-700 group-hover:scale-105"
              />
              <span
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${i % 2 === 0 ? th.soft : th.accent}e8 0%, ${i % 2 === 0 ? th.soft : th.accent}8c 55%, transparent 100%)`,
                }}
              />
              <span className="relative z-10 text-[9px] font-semibold uppercase tracking-widest opacity-75">
                {p.group}
              </span>
              <span
                className={[
                  "relative z-10 mt-2 block font-semibold leading-tight",
                  i === 0 ? "text-3xl sm:text-4xl" : "text-lg",
                ].join(" ")}
                style={{ fontFamily: th.heading }}
              >
                {p.name}
              </span>
              {i === 0 && p.desc && (
                <span className="relative z-10 mt-3 block max-w-xs text-sm leading-6 opacity-75">
                  {p.desc}
                </span>
              )}
              <span className="absolute bottom-5 left-5 z-10 text-sm font-bold tabular-nums">
                {naira(p.price)}
              </span>
              <span
                className="absolute bottom-5 right-5 z-10 grid size-9 place-items-center rounded-full"
                style={{
                  background: i % 2 === 0 ? th.accent : th.bg,
                  color: i % 2 === 0 ? th.accentInk : th.ink,
                }}
              >
                <Plus className="size-4" />
              </span>
            </ItemLink>
          ))}
        </div>
      );

    case "polaroid":
      return (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {items.map((p, i) => (
            <ItemLink
              key={p.id}
              vendor={v}
              product={p}
              className="group block rounded-2xl border p-2.5 pb-4 transition-all hover:-translate-y-1 hover:shadow-xl sm:p-3 sm:pb-5"
              style={{
                background: th.bg,
                borderColor: th.line,
              }}
            >
              <ItemArt
                vendor={v}
                seed={i}
                label={p.name}
                image={p.images?.[0]}
                className="aspect-square rounded-xl"
              />
              <p className="mt-3 truncate text-center text-sm font-medium">{p.name}</p>
              <p className="mt-1 text-center text-sm font-bold" style={{ color: th.accent }}>
                {naira(p.price)}
              </p>
            </ItemLink>
          ))}
        </div>
      );

    case "cards":
    default:
      return (
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard
              key={p.id}
              vendor={v}
              product={p}
              index={i}
              tall={type === "fashion"}
              tpl={tpl}
            />
          ))}
        </div>
      );
  }
}

/* ───────────────── TRUST STRIP ───────────────── */

function TrustSection({ vendor: v }: { vendor: Vendor }) {
  const th = v.theme;

  const items = [
    {
      icon: PackageCheck,
      title: "Delivery & fulfilment",
      detail: v.delivery?.split(".")[0] || "Ask the store about delivery",
    },
    {
      icon: Star,
      title: "Customer rating",
      detail: Number(v.reviews) > 0 && Number(v.rating) > 0
        ? `${Number(v.rating).toFixed(1)} average · ${v.reviews} reviews`
        : "New on Peniel · No reviews yet",
    },
    {
      icon: Clock,
      title: "Opening hours",
      detail: v.hours || "Ask the store for opening times",
    },
  ];

  return (
    <section
      id="reviews"
      className="border-y"
      style={{ borderColor: th.line, background: th.soft }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 px-4 sm:grid-cols-3 sm:px-6">
        {items.map((item, index) => (
          <div
            key={item.title}
            className={[
              "flex items-start gap-3 py-5 sm:px-5 sm:py-7",
              index > 0 ? "border-t sm:border-l sm:border-t-0" : "",
            ].join(" ")}
            style={{ borderColor: th.line }}
          >
            <span
              className="grid size-10 shrink-0 place-items-center rounded-xl border"
              style={{
                background: th.bg,
                color: th.accent,
                borderColor: th.line,
              }}
            >
              <item.icon className="size-4" strokeWidth={1.7} />
            </span>

            <span className="min-w-0">
              <span className="block text-[9px] font-bold uppercase tracking-widest opacity-50">
                {item.title}
              </span>
              <span className="mt-1 block text-sm font-medium leading-6">{item.detail}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────── BRAND STORY ───────────────── */

function BrandStory({ vendor: v, tpl }: P) {
  const th = v.theme;

  return (
    <section id="about" className="border-y" style={{ borderColor: th.line, background: th.soft }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-[1fr_0.7fr] md:items-center md:gap-16">
        <div className="max-w-2xl">
          <Eyebrow color={th.accent}>The story behind the brand</Eyebrow>

          <h2
            className={[
              "mt-5 text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl",
              tpl.caps ? "uppercase" : "",
            ].join(" ")}
            style={{ fontFamily: th.heading }}
          >
            A little about {v.name}
          </h2>

          <p className="mt-5 text-sm leading-8 opacity-65 sm:text-base">{v.about}</p>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-xs opacity-65">
            {v.verified && (
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4" style={{ color: th.accent }} />
                Verified Peniel store
              </span>
            )}

            <span className="inline-flex items-center gap-2">
              <Sparkles className="size-4" style={{ color: th.accent }} />
              {Number(v.reviews) > 0 && Number(v.rating) > 0
                ? `${Number(v.rating).toFixed(1)} customer rating`
                : "New on Peniel"}
            </span>
          </div>
        </div>

        <div
          className="flex flex-col items-start gap-5 rounded-2xl border p-6 sm:p-9"
          style={{
            background: th.bg,
            borderColor: th.line,
          }}
        >
          <span
            className="grid size-12 place-items-center rounded-xl"
            style={{ background: th.soft, color: th.accent }}
          >
            <Zap className="size-5" />
          </span>

          <Eyebrow color={th.accent}>Ready when you are</Eyebrow>

          <p
            className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl"
            style={{ fontFamily: th.heading }}
          >
            Find something you will love.
          </p>

          <p className="text-sm leading-7 opacity-60">
            Explore the collection and connect directly with {v.name}.
          </p>

          <Button vendor={v}>{cta(v)}</Button>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── MAIN STOREFRONT ───────────────── */

export function ComposedStore({ vendor, tpl }: P) {
  const v = vendor;
  const th = v.theme;
  const type = category(v);
  const isCinematic = tpl.id === "cinematic";
  const isGardenFresh = tpl.id === "garden-fresh";
  const isBurgerBarn = tpl.id === "burger-barn";

  const catalogueTitle =
    type === "events"
      ? "Find your next experience"
      : type === "gifts"
        ? "Thoughtful things, beautifully chosen"
        : type === "services"
          ? "Services made simple"
          : type === "nightlife"
            ? "The menu & experiences"
            : type === "electronics"
              ? "Tech, thoughtfully selected"
              : type === "fashion"
                ? "The collection"
                : type === "beauty"
                  ? "Our treatments & services"
                  : type === "food"
                    ? "Explore our menu"
                    : type === "hospitality"
                      ? "Rooms & experiences"
                      : v.fulfilment === "booking"
                        ? "Explore our services"
                        : v.fulfilment === "order"
                          ? "Explore our collection"
                          : "Explore available options";

  const catalogueDescription =
    type === "events"
      ? "Explore the experiences and event options currently available from this organiser."
      : type === "gifts"
        ? "Discover flowers, keepsakes and thoughtful gifts selected by this store."
        : type === "services"
          ? "Explore the services offered and choose the option that suits your needs."
          : type === "nightlife"
            ? "Explore the food, drinks and experiences available at this venue."
            : type === "electronics"
              ? "Explore phones, laptops, audio, accessories and dependable repairs from one trusted store."
              : type === "fashion"
                ? "Discover thoughtfully designed pieces, carefully selected fabrics and timeless styles."
                : type === "beauty"
                  ? "Explore our services and find the right experience for you."
                  : type === "food"
                    ? "Explore our selection and find something you will love."
                    : type === "hospitality"
                      ? "Discover comfortable spaces and experiences for your next stay."
                      : v.fulfilment === "booking"
                        ? "Find the service that is right for you and choose your preferred option."
                        : v.fulfilment === "order"
                          ? "Discover what we have prepared for you."
                          : "Explore the options available for your stay.";

  const catalogueLabel =
    type === "events"
      ? "What's happening"
      : type === "gifts"
        ? "The gift edit"
        : type === "services"
          ? "Our services"
          : type === "nightlife"
            ? "At the venue"
            : type === "electronics"
              ? "Devices & essentials"
              : type === "fashion"
                ? "Selected pieces"
                : type === "beauty"
                  ? "Our services"
                  : type === "food"
                    ? "Freshly prepared"
                    : type === "hospitality"
                      ? "Stay with us"
                      : "Our catalogue";

  return (
    <div
      className={`storefront-page min-h-screen overflow-x-clip antialiased ${isCinematic ? "tpl-cinematic cinematic" : isGardenFresh ? "tpl-garden garden" : isBurgerBarn ? "tpl-burger burger" : ""} store-category-${type} store-template-${tpl.id}`}
      style={{
        background: th.bg,
        color: th.ink,
      }}
    >
      <HeroBlock vendor={v} tpl={tpl} />

      <TrustSection vendor={v} />

      {/* Catalogue */}
      <section
        id="catalogue"
        className={`store-catalogue-section ${
          isCinematic
            ? "mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:px-8 sm:py-32"
            : isGardenFresh
              ? "mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:px-8 sm:py-28"
              : isBurgerBarn
                ? "mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
                : "mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
        }`}
      >
        <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <Eyebrow color={th.accent}>{catalogueLabel}</Eyebrow>

            <h2
              className={[
                "mt-4 text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl",
                tpl.caps ? "uppercase" : "",
              ].join(" ")}
              style={{ fontFamily: th.heading }}
            >
              {catalogueTitle}
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 opacity-60">{catalogueDescription}</p>
          </div>

          <span
            className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{
              borderColor: th.line,
              background: th.soft,
            }}
          >
            <span className="size-1.5 rounded-full" style={{ background: th.accent }} />
            {v.products.length} {v.products.length === 1 ? "item" : "items"}
          </span>
        </div>

        <CatalogBlock vendor={v} tpl={tpl} />
      </section>

      <BrandStory vendor={v} tpl={tpl} />

      {/* Store contact */}
      <footer
        id="visit"
        className="store-composed-footer mx-auto max-w-[1440px] px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-20 lg:px-10"
      >
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <div className="flex items-center gap-3">
              {v.logo ? (
                <img
                  src={v.logo}
                  alt={`${v.name} logo`}
                  className="size-12 rounded-xl border object-cover"
                  style={{ borderColor: th.line }}
                />
              ) : (
                <span
                  className="grid size-12 place-items-center rounded-xl text-sm font-bold"
                  style={{ background: th.accent, color: th.accentInk, fontFamily: th.heading }}
                >
                  {v.monogram}
                </span>
              )}

              <div>
                <p className="text-sm font-bold">{v.name}</p>
                <p className="mt-0.5 text-[10px] opacity-50">Official Peniel store</p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-xs leading-7 opacity-55">{v.about}</p>

            <div className="mt-4">
              <StoreBadges vendor={v} />
            </div>
          </div>

          <div>
            <Eyebrow color={th.accent}>Find us</Eyebrow>
            <div className="mt-5 flex items-start gap-2 text-xs leading-6 opacity-65">
              <MapPin className="mt-1 size-4 shrink-0" style={{ color: th.accent }} />
              {v.location}
            </div>

            <div className="mt-4 flex items-start gap-2 text-xs leading-6 opacity-65">
              <Clock className="mt-1 size-4 shrink-0" style={{ color: th.accent }} />
              {v.hours}
            </div>
          </div>

          <div>
            <Eyebrow color={th.accent}>Get in touch</Eyebrow>

            <a
              href={`/messages?v=${v.slug}`}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-opacity hover:opacity-80"
              style={{
                background: th.accent,
                color: th.accentInk,
              }}
            >
              <MessageCircle className="size-4" />
              Chat with us
              <ArrowUpRight className="size-3.5" />
            </a>

            <p className="mt-4 text-[10px] leading-6 opacity-45">
              Your contact details stay private on Peniel. All conversations are protected.
            </p>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-3 border-t pt-6 text-[10px] opacity-45 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: th.line }}
        >
          <p>
            © {new Date().getFullYear()} {v.name}. All rights reserved.
          </p>
          <a href="/" className="font-semibold transition-opacity hover:opacity-100">
            Powered by Peniel · Payments secured by Peniel Pay
          </a>
        </div>
      </footer>
    </div>
  );
}
