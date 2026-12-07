import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Plus,
  Star,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  PackageCheck,
  ChevronRight,
  Zap,
  Quote,
  Tag,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { naira, type Product, type Vendor } from "@/lib/data";
import type { StoreTemplate } from "@/lib/templates";
import { ItemArt, ItemLink, StoreBadges } from "./store-kit";

type P = { vendor: Vendor; tpl: StoreTemplate };

/* ───────────────── helpers ───────────────── */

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
  if (type === "food") return "Explore menu";
  if (type === "beauty") return "Book appointment";
  if (type === "services") return "Book a service";
  if (type === "hospitality") return "View rooms";
  if (type === "nightlife") return "Explore drinks";
  if (type === "events") return "Explore events";
  if (type === "gifts") return "Explore gifts";
  if (type === "electronics") return "Shop devices";
  return "Explore collection";
};

function Eyebrow({ children, color }: { children: ReactNode; color: string }) {
  return (
    <p
      className="text-[10px] font-bold uppercase tracking-[0.24em]"
      style={{ color }}
    >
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
        "font-semibold leading-[1.02] tracking-[-0.045em]",
        tpl.caps ? "uppercase tracking-[-0.02em]" : "",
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
  size = "md",
}: {
  vendor: Vendor;
  children: ReactNode;
  ghost?: boolean;
  href?: string;
  size?: "md" | "sm";
}) {
  const th = vendor.theme;
  const isSm = size === "sm";

  return (
    <a
      href={href}
      className={[
        "group inline-flex items-center justify-center gap-2.5 font-semibold transition-all duration-300",
        "hover:-translate-y-[1px] active:translate-y-0",
        isSm
          ? "min-h-10 rounded-full px-4 text-[11px]"
          : "min-h-12 rounded-full px-6 text-xs",
      ].join(" ")}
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
              boxShadow: `0 10px 30px -16px ${th.accent}`,
            }
      }
    >
      {children}
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function StoreMeta({ vendor }: { vendor: Vendor }) {
  const th = vendor.theme;
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs">
      <span className="inline-flex items-center gap-1.5 opacity-60">
        <MapPin className="size-3.5" style={{ color: th.accent }} />
        {vendor.location}
      </span>
      <span className="inline-flex items-center gap-1.5 opacity-60">
        <Clock className="size-3.5" style={{ color: th.accent }} />
        {vendor.hours}
      </span>
    </div>
  );
}

function RatingBadge({ vendor, tone = "soft" }: { vendor: Vendor; tone?: "soft" | "solid" }) {
  const th = vendor.theme;
  const rating = Number(vendor.rating);
  const reviewCount = Number(vendor.reviews);
  const hasReviews =
    Number.isFinite(rating) && rating > 0 && Number.isFinite(reviewCount) && reviewCount > 0;

  const bg = tone === "solid" ? th.accent : `${th.soft}`;
  const fg = tone === "solid" ? th.accentInk : th.ink;

  return (
    <span
      className="inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 text-[11px]"
      style={{
        background: bg,
        color: fg,
        border: tone === "soft" ? `1px solid ${th.line}` : "none",
      }}
    >
      <Star
        className="size-3.5 shrink-0"
        fill={hasReviews ? th.accent : "none"}
        stroke={hasReviews && tone === "solid" ? th.accentInk : th.accent}
      />
      {hasReviews ? (
        <>
          <span className="font-semibold tabular-nums">{rating.toFixed(1)}</span>
          <span className="opacity-60">
            {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
          </span>
        </>
      ) : (
        <>
          <span className="font-semibold">New on Peniel</span>
          <span className="opacity-60">· Be the first</span>
        </>
      )}
    </span>
  );
}

function VerifiedBadge({ vendor }: { vendor: Vendor }) {
  if (!vendor.verified) return null;
  const th = vendor.theme;
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em]"
      style={{
        background: `${th.accent}12`,
        color: th.accent,
        border: `1px solid ${th.accent}30`,
      }}
    >
      <ShieldCheck className="size-3" strokeWidth={2.2} />
      Verified
    </span>
  );
}

function OrderBadge({ vendor }: { vendor: Vendor }) {
  const th = vendor.theme;
  const label = String(vendor.orders ?? "").trim();
  const valid = Boolean(label) && !/^new on peniel$/i.test(label) && !/^0(?:\s|$)/.test(label);
  if (!valid) return null;
  return (
    <span
      className="inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 text-[11px] font-medium"
      style={{ background: th.soft, border: `1px solid ${th.line}`, color: th.ink }}
    >
      <PackageCheck className="size-3.5" style={{ color: th.accent }} />
      {label}
    </span>
  );
}

/* ───────────────── HERO ───────────────── */

function HeroMedia({
  vendor,
  className,
  ratio = "aspect-[16/9]",
  aspect,
}: {
  vendor: Vendor;
  className?: string;
  ratio?: string;
  aspect?: CSSProperties["aspectRatio"];
}) {
  const th = vendor.theme;
  return (
    <div
      className={`group relative overflow-hidden ${className ?? ""}`}
      style={{ background: th.soft }}
    >
      <div className={ratio} style={{ aspectRatio: aspect }}>
        {vendor.cover ? (
          <img
            src={vendor.cover}
            alt={`${vendor.name} storefront`}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.02]"
            width={1600}
            height={1400}
            fetchPriority="high"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              background: `radial-gradient(circle at 70% 20%, ${th.accent}18, transparent 45%), ${th.soft}`,
            }}
          >
            <span
              className="grid size-20 place-items-center rounded-[1.5rem] text-2xl font-semibold"
              style={{
                color: th.accent,
                border: `1px solid ${th.accent}24`,
                background: `${th.bg}cc`,
                fontFamily: th.heading,
              }}
            >
              {vendor.monogram}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function HeroBlock({ vendor: v, tpl }: P) {
  const th = v.theme;
  const type = category(v);
  const rating = Number(v.rating);
  const reviewCount = Number(v.reviews);
  const hasReviews = Number.isFinite(rating) && rating > 0 && reviewCount > 0;

  switch (tpl.hero) {
    /* CENTERED — quiet, editorial magazine cover */
    case "centered": {
      return (
        <section className="store-hero store-hero-centered relative mx-auto max-w-5xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
          <div className="text-center">
            <div className="mx-auto mb-6 inline-flex items-center gap-2.5">
              {v.logo ? (
                <img
                  src={v.logo}
                  alt=""
                  className="h-9 w-auto object-contain"
                />
              ) : (
                <span
                  className="grid size-10 place-items-center rounded-full text-sm font-semibold"
                  style={{ background: th.accent, color: th.accentInk, fontFamily: th.heading }}
                >
                  {v.monogram}
                </span>
              )}
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] opacity-55">
                {v.categoryLabel}
              </span>
            </div>

            <Heading
              vendor={v}
              tpl={tpl}
              className="mx-auto max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02]"
            >
              {v.name}
            </Heading>

            {v.tagline && (
              <p className="mx-auto mt-5 max-w-xl text-[14px] leading-7 opacity-60 sm:text-base">
                {v.tagline}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              <RatingBadge vendor={v} />
              <VerifiedBadge vendor={v} />
              <OrderBadge vendor={v} />
            </div>

            <div className="mt-8 flex justify-center">
              <Button vendor={v}>{cta(v)}</Button>
            </div>

            <div
              className="mx-auto mt-10 h-px w-16"
              style={{ background: th.accent, opacity: 0.5 }}
            />
          </div>

          <HeroMedia
            vendor={v}
            className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[1.25rem] shadow-[0_28px_80px_-48px_rgba(0,0,0,0.42)] sm:max-w-4xl"
            ratio="aspect-[16/9]"
          />
        </section>
      );
    }

    /* BANNER — full-bleed cinematic, bottom-anchored */
    case "banner": {
      return (
        <section className="store-hero store-hero-banner relative isolate min-h-[70vh] overflow-hidden sm:min-h-[78vh]">
          <div className="absolute inset-0 -z-10">
            <HeroMedia
              vendor={v}
              className="h-full w-full"
              ratio="h-full w-full"
            />
          </div>

          <div
            className="absolute inset-0 -z-10"
            style={{
              background: `linear-gradient(180deg, ${th.bg}08 0%, ${th.bg}30 45%, ${th.bg}95 82%, ${th.bg} 100%)`,
            }}
          />

          <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24 lg:px-12">
            <div className="max-w-3xl">
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md"
                  style={{
                    borderColor: `${th.ink}24`,
                    background: `${th.bg}80`,
                    color: th.ink,
                  }}
                >
                  <span className="size-1.5 rounded-full" style={{ background: th.accent }} />
                  {v.categoryLabel}
                </span>
                <RatingBadge vendor={v} />
                <OrderBadge vendor={v} />
              </div>

              <Heading
                vendor={v}
                tpl={tpl}
                className="max-w-2xl text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.98]"
              >
                {v.name}
              </Heading>

              {v.tagline && (
                <p className="mt-5 max-w-xl text-base leading-relaxed opacity-80 sm:text-lg">
                  {v.tagline}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button vendor={v}>{cta(v)}</Button>
                <Button vendor={v} ghost href="#catalogue">
                  Browse all
                </Button>
              </div>

              <div
                className="mt-10 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-3 border-t pt-6 text-[12px] sm:grid-cols-4"
                style={{ borderColor: `${th.line}66` }}
              >
                <MetaItem icon={MapPin} label="Find us" value={v.location.split(",")[0] ?? v.location} accent={th.accent} />
                <MetaItem icon={Clock} label="Hours" value={v.hours.split(".")[0] ?? v.hours} accent={th.accent} />
                {v.verified ? (
                  <MetaItem icon={ShieldCheck} label="Status" value="Verified business" accent={th.accent} />
                ) : (
                  <MetaItem icon={Sparkles} label="New" value="New on Peniel" accent={th.accent} />
                )}
                <MetaItem
                  icon={hasReviews ? Star : Sparkles}
                  label={hasReviews ? "Rating" : "Reviews"}
                  value={
                    hasReviews
                      ? `${rating.toFixed(1)} · ${reviewCount} reviews`
                      : "Be the first to review"
                  }
                  accent={th.accent}
                />
              </div>
            </div>
          </div>
        </section>
      );
    }

    /* POSTER — bold graphic split, editorial poster */
    case "poster": {
      return (
        <section className="store-hero store-hero-poster relative overflow-hidden pt-5 sm:pt-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div
              className="grid items-stretch overflow-hidden rounded-[1.25rem] md:grid-cols-[1.1fr_0.9fr]"
              style={{ background: th.soft, border: `1px solid ${th.line}` }}
            >
              <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-16">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{ background: th.accent, color: th.accentInk }}
                    >
                      {v.categoryLabel}
                    </span>
                    <VerifiedBadge vendor={v} />
                  </div>

                  <Heading
                    vendor={v}
                    tpl={tpl}
                    className="mt-6 max-w-[18ch] text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[0.95]"
                  >
                    {v.name}
                  </Heading>

                  {v.tagline && (
                    <p className="mt-5 max-w-md text-base font-medium leading-relaxed opacity-80">
                      {v.tagline}
                    </p>
                  )}
                </div>

                <div className="mt-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <RatingBadge vendor={v} />
                    <OrderBadge vendor={v} />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button vendor={v}>{cta(v)}</Button>
                    <Button vendor={v} ghost href="#catalogue">
                      Browse all
                    </Button>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[320px] md:min-h-[520px]">
                <HeroMedia vendor={v} className="h-full w-full" ratio="h-full w-full" />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(to right, ${th.soft} 0%, transparent 40%)`,
                  }}
                />
                <div
                  className="absolute bottom-5 right-5 rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em]"
                  style={{ background: th.accent, color: th.accentInk }}
                >
                  {type === "food" ? "View menu" : "Shop now"}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    /* MINIMAL — quiet luxury, spacious */
    case "minimal": {
      return (
        <section
          className="store-hero store-hero-minimal mx-auto max-w-5xl px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20"
        >
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <Eyebrow color={th.accent}>{v.categoryLabel}</Eyebrow>

              <Heading
                vendor={v}
                tpl={tpl}
                className="mt-5 max-w-[18ch] text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[1.02]"
              >
                {v.name}
              </Heading>

              <p className="mt-5 max-w-lg text-[14px] leading-7 opacity-60">
                {v.about || v.tagline}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <RatingBadge vendor={v} />
              <VerifiedBadge vendor={v} />
              <Button vendor={v} size="sm">
                {cta(v)}
              </Button>
            </div>
          </div>

          <div
            className="mt-10 border-t pt-8"
            style={{ borderColor: th.line }}
          >
            <HeroMedia
              vendor={v}
              className="overflow-hidden rounded-[1rem]"
              ratio="aspect-[16/8]"
            />
          </div>
        </section>
      );
    }

    /* MAGAZINE — editorial masthead + center feature */
    case "magazine": {
      return (
        <section className="store-hero store-hero-magazine mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20">
          <div
            className="flex items-center justify-between border-y py-3 text-[9px] font-semibold uppercase tracking-[0.22em] opacity-55"
            style={{ borderColor: th.line }}
          >
            <span>{v.categoryLabel}</span>
            <span className="hidden sm:inline">A Peniel feature</span>
            <span>{v.location.split(",")[0]}</span>
          </div>

          <Heading
            vendor={v}
            tpl={tpl}
            className="mx-auto mt-10 max-w-3xl text-center text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-[0.98]"
          >
            {v.name}
          </Heading>

          <div className="mt-10 grid items-start gap-8 md:grid-cols-[0.85fr_1.3fr_0.85fr] md:gap-10">
            <div className="order-2 md:order-1">
              <p className="text-[13px] leading-7 opacity-65">{v.about}</p>

              <div className="mt-6 flex flex-col gap-2">
                <RatingBadge vendor={v} />
                <VerifiedBadge vendor={v} />
              </div>
            </div>

            <div className="order-1 md:order-2">
              <HeroMedia
                vendor={v}
                className="overflow-hidden rounded-[1.25rem]"
                ratio="aspect-[4/5]"
              />
            </div>

            <div className="order-3 flex flex-col gap-5">
              {v.tagline && (
                <div>
                  <Quote className="size-4 opacity-30" style={{ color: th.accent }} />
                  <p
                    className="mt-2 text-xl leading-tight"
                    style={{ fontFamily: th.heading, fontWeight: 500 }}
                  >
                    {v.tagline}
                  </p>
                </div>
              )}

              <Button vendor={v} size="sm">
                {cta(v)}
              </Button>
            </div>
          </div>
        </section>
      );
    }

    /* MARQUEE — energetic street-market ticker */
    case "marquee": {
      const marqueeItems = [
        v.tagline,
        v.categoryLabel,
        v.location.split(",")[0],
        hasReviews ? `${rating.toFixed(1)} ★ · ${reviewCount} reviews` : "New on Peniel",
      ].filter(Boolean) as string[];

      return (
        <>
          <div
            className="store-marquee-track overflow-hidden border-y py-3"
            style={{ background: th.soft, borderColor: th.line }}
          >
            <div className="flex w-max items-center">
              {Array.from({ length: 2 }).map((_, pass) => (
                <div key={pass} className="flex items-center">
                  {marqueeItems.map((label, i) => (
                    <span
                      key={`${pass}-${i}`}
                      className="mx-6 text-[10px] font-bold uppercase tracking-[0.22em] whitespace-nowrap"
                      style={{ color: i % 2 === 0 ? th.ink : th.accent }}
                    >
                      {label}
                      <span className="mx-6 opacity-30">◆</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <section className="store-hero store-hero-marquee mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[1fr_1.05fr]">
            <div>
              <Eyebrow color={th.accent}>{v.categoryLabel}</Eyebrow>

              <Heading
                vendor={v}
                tpl={tpl}
                className="mt-5 text-[clamp(2rem,4.8vw,3.2rem)] font-semibold leading-[1.02]"
              >
                {v.name}
              </Heading>

              {v.tagline && (
                <p className="mt-4 max-w-md text-[14px] leading-7 opacity-60">
                  {v.tagline}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-2">
                <RatingBadge vendor={v} />
                <VerifiedBadge vendor={v} />
                <OrderBadge vendor={v} />
              </div>

              <div className="mt-7">
                <Button vendor={v}>{cta(v)}</Button>
              </div>
            </div>

            <HeroMedia
              vendor={v}
              className="overflow-hidden rounded-[1.25rem]"
              ratio="aspect-[5/4]"
            />
          </section>
        </>
      );
    }

    /* SPLIT — classic balanced two-column */
    case "split":
    default: {
      return (
        <section className="store-hero store-hero-split mx-auto grid max-w-7xl items-center gap-8 px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24 md:grid-cols-2 md:gap-14">
          <div className="order-2 md:order-1">
            <div className="flex flex-wrap items-center gap-2">
              <Eyebrow color={th.accent}>{v.categoryLabel}</Eyebrow>
              <span className="h-px flex-1 opacity-30" style={{ background: th.accent }} />
            </div>

            <Heading
              vendor={v}
              tpl={tpl}
              className="mt-5 max-w-[20ch] text-[clamp(2rem,4.6vw,3.2rem)] font-semibold leading-[1.02]"
            >
              {v.name}
            </Heading>

            {v.tagline && (
              <p className="mt-5 max-w-lg text-[15px] leading-7 opacity-65">
                {v.tagline}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <StoreMeta vendor={v} />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <RatingBadge vendor={v} />
              <VerifiedBadge vendor={v} />
              <OrderBadge vendor={v} />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button vendor={v}>{cta(v)}</Button>
              <Button vendor={v} ghost href="#catalogue">
                Browse all
              </Button>
            </div>

            {hasReviews && (
              <div
                className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6"
                style={{ borderColor: th.line }}
              >
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-50">
                    Customer rating
                  </p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums leading-none">
                    {rating.toFixed(1)}
                    <span className="ml-1 text-[11px] opacity-40">/ 5.0</span>
                  </p>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="size-3.5"
                      fill={n <= Math.round(rating) ? th.accent : "transparent"}
                      stroke={th.accent}
                    />
                  ))}
                </div>
                <p className="text-[11px] opacity-50">
                  Based on {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
                </p>
              </div>
            )}
          </div>

          <div className="relative order-1 md:order-2">
            <HeroMedia
              vendor={v}
              className="overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem]"
              ratio="aspect-[4/5]"
            />

            <div
              className="absolute -bottom-6 -left-4 hidden rounded-xl border p-4 backdrop-blur-md sm:block sm:w-[240px]"
              style={{ background: `${th.bg}f2`, borderColor: th.line }}
            >
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-50">
                {hasReviews ? "Loved by locals" : "Just opened"}
              </p>
              <p className="mt-2 text-sm font-semibold leading-6">
                {hasReviews
                  ? `Rated ${rating.toFixed(1)} by ${reviewCount} customers.`
                  : "Be the first to leave a review."}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] opacity-60">
                <MapPin className="size-3" style={{ color: th.accent }} />
                {v.location.split(",")[0]}
              </div>
            </div>
          </div>
        </section>
      );
    }
  }
}

function MetaItem({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div>
      <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-50">
        {label}
      </p>
      <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-medium leading-5">
        <Icon className="size-3.5 shrink-0" style={{ color: accent }} />
        <span className="truncate">{value}</span>
      </p>
    </div>
  );
}

/* ───────────────── PRODUCT CARDS ───────────────── */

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
  const type = category(v);
  const fashion = type === "fashion";
  const electronics = type === "electronics";
  const beauty = type === "beauty";
  const food = type === "food" || type === "nightlife";
  const services = type === "services" || type === "beauty";

  const isCinematic = tpl?.id === "cinematic";
  const isGardenFresh = tpl?.id === "garden-fresh";
  const isBurgerBarn = tpl?.id === "burger-barn";

  const radius = isCinematic
    ? "rounded-[1.75rem]"
    : isBurgerBarn
      ? "rounded-xl"
      : isGardenFresh
        ? "rounded-[1.25rem]"
        : fashion || beauty || food
          ? "rounded-[1rem]"
          : "rounded-xl";

  const mediaAspect = tall || fashion || beauty ? "aspect-[3/4]" : electronics ? "aspect-[4/3]" : "aspect-[4/3]";

  return (
    <ItemLink
      vendor={v}
      product={p}
      className={[
        "store-product-card group block overflow-hidden transition-all duration-300",
        radius,
        "border",
        isCinematic
          ? "hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-32px_rgba(0,0,0,0.28)]"
          : "hover:-translate-y-1 hover:shadow-[0_22px_50px_-30px_rgba(0,0,0,0.22)]",
      ].join(" ")}
      style={{ borderColor: th.line, background: th.bg }}
    >
      <div className="store-product-media relative overflow-hidden">
        <ItemArt
          vendor={v}
          seed={index}
          label={p.name}
          image={p.images?.[0]}
          className={`${mediaAspect} w-full transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]`}
        />

        {p.tag && (
          <span
            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.12em] shadow-sm"
            style={{
              background: th.accent,
              color: th.accentInk,
            }}
          >
            {p.tag}
          </span>
        )}

        {electronics && p.group && (
          <span
            className="absolute bottom-3 left-3 rounded-md px-2 py-1 text-[9px] font-semibold"
            style={{
              background: `${th.bg}dd`,
              color: th.ink,
              border: `1px solid ${th.line}`,
              backdropFilter: "blur(6px)",
            }}
          >
            {p.group}
          </span>
        )}

        {food && p.meta && (
          <span
            className="absolute bottom-3 left-3 rounded-md px-2 py-1 text-[9px] font-semibold"
            style={{
              background: `${th.bg}dd`,
              color: th.ink,
              border: `1px solid ${th.line}`,
              backdropFilter: "blur(6px)",
            }}
          >
            {p.meta}
          </span>
        )}

        <span
          className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full shadow-md transition-all duration-300 group-hover:scale-110"
          style={{ background: th.accent, color: th.accentInk }}
        >
          <ArrowUpRight className="size-3.5" />
        </span>
      </div>

      <div
        className={[
          "store-product-copy flex min-h-[112px] flex-col justify-between gap-3 p-4 sm:p-5",
          fashion || beauty ? "text-center items-center" : "",
        ].join(" ")}
      >
        <div className={fashion || beauty ? "w-full" : ""}>
          <p className="truncate text-[13px] font-semibold leading-tight tracking-tight sm:text-sm">
            {p.name}
          </p>

          {p.desc && !fashion && (
            <p className="mt-1.5 line-clamp-2 text-[11px] leading-5 opacity-50 sm:text-xs">
              {p.desc}
            </p>
          )}

          {fashion && p.meta && (
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.16em] opacity-45">
              {p.meta}
            </p>
          )}
        </div>

        <div
          className={[
            "flex items-center justify-between gap-2 border-t pt-2.5",
            fashion || beauty ? "w-full" : "",
          ].join(" ")}
          style={{ borderColor: th.line }}
        >
          <p className="text-[13px] font-bold tabular-nums sm:text-sm" style={{ color: th.accent }}>
            {naira(p.price)}
          </p>
          <span className="grid size-8 place-items-center rounded-full transition-transform group-hover:scale-110"
            style={{ background: th.soft, color: th.ink }}
          >
            <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </ItemLink>
  );
}

/* ───────────────── CATALOGUE ───────────────── */

function EmptyState({ vendor }: { vendor: Vendor }) {
  const th = vendor.theme;
  return (
    <div
      className="rounded-2xl border border-dashed px-6 py-16 text-center"
      style={{ borderColor: th.line, background: th.soft }}
    >
      <span
        className="mx-auto grid size-12 place-items-center rounded-full"
        style={{ background: th.bg, color: th.accent }}
      >
        <PackageCheck className="size-5" />
      </span>
      <h3 className="mt-4 text-base font-semibold" style={{ fontFamily: th.heading }}>
        The collection is being prepared
      </h3>
      <p className="mx-auto mt-2 max-w-sm text-[13px] leading-6 opacity-60">
        Please check back soon or contact {vendor.name} for more information.
      </p>
    </div>
  );
}

function CatalogBlock({ vendor: v, tpl }: P) {
  const items = v.products;
  const th = v.theme;
  const type = category(v);

  if (items.length === 0) return <EmptyState vendor={v} />;

  switch (tpl.catalog) {
    case "list":
      return (
        <div className="space-y-10">
          {v.groups.map((group, groupIndex) => {
            const groupItems = items.filter((p) => p.group === group);
            if (!groupItems.length) return null;

            return (
              <div key={group} className="mb-8">
                <div className="mb-5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
                  <div>
                    <Eyebrow color={th.accent}>
                      {String(groupIndex + 1).padStart(2, "0")} / Collection
                    </Eyebrow>
                    <h3
                      className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl"
                      style={{ fontFamily: th.heading }}
                    >
                      {group}
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.16em] opacity-45">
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
                      className="group flex overflow-hidden rounded-xl border transition-all duration-300 hover:shadow-[0_18px_40px_-28px_rgba(0,0,0,0.22)] hover:-translate-y-0.5"
                      style={{ borderColor: th.line, background: th.bg }}
                    >
                      <div className="relative w-32 shrink-0 overflow-hidden sm:w-40">
                        <ItemArt
                          vendor={v}
                          seed={i + groupIndex * 3}
                          label={p.name}
                          image={p.images?.[0]}
                          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        {p.tag && (
                          <span
                            className="absolute left-2 top-2 rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] shadow-sm"
                            style={{ background: th.accent, color: th.accentInk }}
                          >
                            {p.tag}
                          </span>
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3.5 sm:flex-row sm:items-center sm:p-4">
                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-[14px] font-semibold tracking-tight sm:text-base">
                            {p.name}
                          </h4>
                          {p.desc && (
                            <p className="mt-1 line-clamp-2 text-[11px] leading-5 opacity-55 sm:text-xs">
                              {p.desc}
                            </p>
                          )}
                          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] opacity-50">
                            {p.meta && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="size-2.5" />
                                {p.meta}
                              </span>
                            )}
                            {p.group && (
                              <span
                                className="rounded-full border px-1.5 py-0.5"
                                style={{ borderColor: th.line }}
                              >
                                {p.group}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                          <p
                            className="text-[15px] font-bold tabular-nums"
                            style={{ color: th.accent }}
                          >
                            {naira(p.price)}
                          </p>
                          <span
                            className="hidden text-[9px] font-semibold uppercase tracking-[0.12em] opacity-40 sm:inline"
                          >
                            View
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
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {items.map((p, i) => {
            const variant = i % 5;
            const span =
              variant === 0
                ? "lg:row-span-2"
                : variant === 2
                  ? "lg:col-span-2"
                  : variant === 3
                    ? "lg:row-span-2"
                    : "";
            return (
              <div key={p.id} className={span}>
                <ProductCard
                  vendor={v}
                  product={p}
                  index={i}
                  tall={variant === 0 || variant === 3}
                  tpl={tpl}
                />
              </div>
            );
          })}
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
                <div className="mb-5 flex items-baseline justify-between">
                  <h3
                    className="text-xl font-semibold tracking-tight sm:text-2xl"
                    style={{ fontFamily: th.heading }}
                  >
                    {group}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.16em] opacity-45">
                    {groupItems.length} items
                  </span>
                </div>

                <div className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 sm:gap-4">
                  {groupItems.map((p, i) => (
                    <div
                      key={p.id}
                      className="w-[75vw] shrink-0 snap-start sm:w-[300px] md:w-[320px] lg:w-[340px]"
                    >
                      <ProductCard vendor={v} product={p} index={i} tpl={tpl} />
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
          className="grid gap-10 rounded-2xl border p-8 sm:grid-cols-2 sm:gap-12 sm:p-10 lg:p-12"
          style={{ background: th.soft, borderColor: th.line }}
        >
          {v.groups.map((group) => {
            const groupItems = items.filter((p) => p.group === group);
            if (!groupItems.length) return null;

            return (
              <div key={group}>
                <div className="mb-4 flex items-baseline justify-between border-b pb-3" style={{ borderColor: th.accent }}>
                  <h3
                    className="text-base font-semibold uppercase tracking-[0.14em] sm:text-[15px]"
                    style={{ fontFamily: th.heading }}
                  >
                    {group}
                  </h3>
                  <span className="text-[9px] uppercase tracking-[0.16em] opacity-45">
                    {groupItems.length} items
                  </span>
                </div>
                <div className="space-y-3">
                  {groupItems.map((p) => (
                    <ItemLink
                      key={p.id}
                      vendor={v}
                      product={p}
                      className="flex items-baseline gap-2 text-[13px] transition-opacity hover:opacity-60"
                    >
                      <span className="truncate font-medium">{p.name}</span>
                      <span className="flex-1 border-b border-dotted opacity-30" />
                      <span className="whitespace-nowrap font-semibold tabular-nums">
                        {naira(p.price)}
                      </span>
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
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 md:auto-rows-[210px] lg:auto-rows-[240px]">
          {items.map((p, i) => {
            const featured = i === 0;
            const isSolid = i % 3 === 0;
            const bg = isSolid ? th.accent : th.soft;
            const fg = isSolid ? th.accentInk : th.ink;
            const span = featured
              ? "col-span-2 md:row-span-2"
              : i === 3
                ? "col-span-2"
                : "";
            return (
              <ItemLink
                key={p.id}
                vendor={v}
                product={p}
                className={[
                  "group relative overflow-hidden rounded-xl p-4 transition-transform duration-300 hover:-translate-y-0.5 sm:p-5",
                  span,
                ].join(" ")}
                style={{ background: bg, color: fg }}
              >
                <ItemArt
                  vendor={v}
                  seed={i}
                  label={p.name}
                  image={p.images?.[0]}
                  className="absolute inset-0 size-full opacity-35 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${bg}f0 0%, ${bg}90 55%, transparent 100%)`,
                  }}
                />
                <span className="relative z-10 text-[9px] font-bold uppercase tracking-[0.18em] opacity-70">
                  {p.group}
                </span>
                <span
                  className={[
                    "relative z-10 mt-1.5 block font-semibold leading-tight",
                    featured ? "text-2xl sm:text-3xl" : "text-sm sm:text-base",
                  ].join(" ")}
                  style={{ fontFamily: th.heading }}
                >
                  {p.name}
                </span>
                {featured && p.desc && (
                  <span className="relative z-10 mt-2 block max-w-[36ch] text-[12px] leading-5 opacity-75">
                    {p.desc}
                  </span>
                )}
                <span className="absolute bottom-4 left-4 z-10 text-[13px] font-bold tabular-nums">
                  {naira(p.price)}
                </span>
                <span
                  className="absolute bottom-4 right-4 z-10 grid size-8 place-items-center rounded-full"
                  style={{
                    background: isSolid ? th.bg : th.accent,
                    color: isSolid ? th.ink : th.accentInk,
                  }}
                >
                  <Plus className="size-3.5" />
                </span>
              </ItemLink>
            );
          })}
        </div>
      );

    case "polaroid":
      return (
        <div className="grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-4">
          {items.map((p, i) => (
            <ItemLink
              key={p.id}
              vendor={v}
              product={p}
              className="group block rounded-lg border p-3 pb-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.2)] sm:p-4 sm:pb-6"
              style={{ background: th.bg, borderColor: th.line }}
            >
              <ItemArt
                vendor={v}
                seed={i}
                label={p.name}
                image={p.images?.[0]}
                className="aspect-square rounded-sm transition-transform duration-500 group-hover:scale-105"
              />
              <p className="mt-3 truncate text-center text-[12px] font-medium sm:text-[13px]">
                {p.name}
              </p>
              <p
                className="mt-1.5 text-center text-[13px] font-bold tabular-nums"
                style={{ color: th.accent }}
              >
                {naira(p.price)}
              </p>
            </ItemLink>
          ))}
        </div>
      );

    case "cards":
    default: {
      const isFood = type === "food" || type === "nightlife";
      const isFashionBeauty = type === "fashion" || type === "beauty";
      const cols = isFashionBeauty ? "lg:grid-cols-4" : isFood ? "lg:grid-cols-3" : "lg:grid-cols-4";
      return (
        <div className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 ${cols}`}>
          {items.map((p, i) => (
            <ProductCard
              key={p.id}
              vendor={v}
              product={p}
              index={i}
              tall={isFashionBeauty}
              tpl={tpl}
            />
          ))}
        </div>
      );
    }
  }
}

/* ───────────────── TRUST ───────────────── */

function TrustSection({ vendor: v }: { vendor: Vendor }) {
  const th = v.theme;
  const rating = Number(v.rating);
  const reviewCount = Number(v.reviews);
  const hasReviews = rating > 0 && reviewCount > 0;

  const items = [
    {
      icon: PackageCheck,
      title: "Delivery & fulfilment",
      detail: v.delivery.split(".")[0] ?? v.delivery,
    },
    {
      icon: Star,
      title: "Customer rating",
      detail: hasReviews
        ? `${rating.toFixed(1)} average · ${reviewCount} reviews`
        : "New on Peniel · No reviews yet",
    },
    {
      icon: Clock,
      title: "Opening hours",
      detail: v.hours,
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
              "flex items-start gap-3 py-5 sm:px-6 sm:py-7",
              index > 0 ? "border-t sm:border-l sm:border-t-0" : "",
            ].join(" ")}
            style={{ borderColor: th.line }}
          >
            <span
              className="grid size-9 shrink-0 place-items-center rounded-full border"
              style={{
                background: th.bg,
                color: th.accent,
                borderColor: th.line,
              }}
            >
              <item.icon className="size-4" strokeWidth={1.8} />
            </span>

            <span className="min-w-0">
              <span className="block text-[9px] font-bold uppercase tracking-[0.2em] opacity-50">
                {item.title}
              </span>
              <span className="mt-1 block text-[13px] font-medium leading-6">
                {item.detail}
              </span>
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
  const rating = Number(v.rating);
  const reviewCount = Number(v.reviews);
  const hasReviews = rating > 0 && reviewCount > 0;

  return (
    <section
      id="about"
      className="border-y"
      style={{ borderColor: th.line, background: th.soft }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-14">
        <div>
          <Eyebrow color={th.accent}>The story behind the brand</Eyebrow>

          <h2
            className={[
              "mt-4 max-w-2xl text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.04em]",
              tpl.caps ? "uppercase" : "",
            ].join(" ")}
            style={{ fontFamily: th.heading }}
          >
            A little about {v.name}
          </h2>

          <p className="mt-5 max-w-xl text-[13px] leading-7 opacity-65 sm:text-sm sm:leading-8">
            {v.about}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] opacity-65">
            {v.verified && (
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5" style={{ color: th.accent }} />
                Verified Peniel store
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-3.5" style={{ color: th.accent }} />
              {hasReviews ? `${rating.toFixed(1)} customer rating` : "New on Peniel"}
            </span>
            {v.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" style={{ color: th.accent }} />
                {v.location.split(",")[0]}
              </span>
            )}
          </div>
        </div>

        <div
          className="flex flex-col items-start gap-4 rounded-2xl border p-6 sm:p-8"
          style={{ background: th.bg, borderColor: th.line }}
        >
          <span
            className="grid size-11 place-items-center rounded-full"
            style={{ background: th.soft, color: th.accent }}
          >
            <Zap className="size-4" />
          </span>

          <Eyebrow color={th.accent}>Ready when you are</Eyebrow>

          <p
            className="text-xl font-semibold leading-tight tracking-tight sm:text-2xl"
            style={{ fontFamily: th.heading }}
          >
            Find something you'll love.
          </p>

          <p className="text-[13px] leading-6 opacity-60">
            Explore the collection and connect directly with {v.name}.
          </p>

          <Button vendor={v} size="sm">
            {cta(v)}
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── MAIN ───────────────── */

export function ComposedStore({ vendor, tpl }: P) {
  const v = vendor;
  const th = v.theme;
  const type = category(v);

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
      className={[
        "storefront-page min-h-screen overflow-x-clip antialiased",
        `store-template-${tpl.id}`,
        `store-category-${type}`,
      ].join(" ")}
      style={{ background: th.bg, color: th.ink }}
    >
      <HeroBlock vendor={v} tpl={tpl} />

      <TrustSection vendor={v} />

      <section
        id="catalogue"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <Eyebrow color={th.accent}>{catalogueLabel}</Eyebrow>

            <h2
              className={[
                "mt-4 text-[clamp(1.9rem,3.8vw,3rem)] font-semibold leading-[1.06] tracking-[-0.04em]",
                tpl.caps ? "uppercase" : "",
              ].join(" ")}
              style={{ fontFamily: th.heading }}
            >
              {catalogueTitle}
            </h2>

            <p className="mt-4 max-w-lg text-[13px] leading-7 opacity-60">
              {catalogueDescription}
            </p>
          </div>

          <span
            className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em]"
            style={{ borderColor: th.line, background: th.soft }}
          >
            <span className="size-1.5 rounded-full" style={{ background: th.accent }} />
            {v.products.length} {v.products.length === 1 ? "item" : "items"}
          </span>
        </div>

        <CatalogBlock vendor={v} tpl={tpl} />
      </section>

      <BrandStory vendor={v} tpl={tpl} />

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
                  className="size-11 rounded-xl border object-cover"
                  style={{ borderColor: th.line }}
                />
              ) : (
                <span
                  className="grid size-11 place-items-center rounded-xl text-sm font-bold"
                  style={{ background: th.accent, color: th.accentInk, fontFamily: th.heading }}
                >
                  {v.monogram}
                </span>
              )}
              <div>
                <p className="text-sm font-bold">{v.name}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] opacity-50">
                  Official Peniel store
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-[12px] leading-6 opacity-55">{v.about}</p>

            <div className="mt-4">
              <StoreBadges vendor={v} />
            </div>
          </div>

          <div>
            <Eyebrow color={th.accent}>Find us</Eyebrow>
            <div className="mt-4 flex items-start gap-2 text-[12px] leading-6 opacity-65">
              <MapPin className="mt-0.5 size-3.5 shrink-0" style={{ color: th.accent }} />
              {v.location}
            </div>
            <div className="mt-3 flex items-start gap-2 text-[12px] leading-6 opacity-65">
              <Clock className="mt-0.5 size-3.5 shrink-0" style={{ color: th.accent }} />
              {v.hours}
            </div>
          </div>

          <div>
            <Eyebrow color={th.accent}>Get in touch</Eyebrow>

            <a
              href={`/messages?v=${v.slug}`}
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[11px] font-semibold transition-opacity hover:opacity-85"
              style={{ background: th.accent, color: th.accentInk }}
            >
              <MessageCircle className="size-3.5" />
              Chat with us
              <ArrowUpRight className="size-3" />
            </a>

            <p className="mt-3 text-[10px] leading-5 opacity-45">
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