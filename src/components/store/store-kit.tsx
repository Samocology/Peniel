import { Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  ChevronLeft,
  Heart,
  MessageCircle,
  Package,
  Share2,
  ShoppingBag,
  Star,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "sonner";
import { app, useApp } from "@/lib/peniel-store";
import { useState, type CSSProperties, type ReactNode } from "react";
import { getVendor, naira, type Product, type Vendor } from "@/lib/data";
import restaurantItem1 from "@/assets/items/restaurant-1.jpg";
import restaurantItem2 from "@/assets/items/restaurant-2.jpg";
import freshFoodItem1 from "@/assets/items/fresh-food-1.jpg";
import freshFoodItem2 from "@/assets/items/fresh-food-2.jpg";
import beautyItem1 from "@/assets/items/beauty-1.jpg";
import beautyItem2 from "@/assets/items/beauty-2.jpg";
import fashionItem1 from "@/assets/items/fashion-1.jpg";
import fashionItem2 from "@/assets/items/fashion-2.jpg";
import bakeryItem1 from "@/assets/items/bakery-1.jpg";
import bakeryItem2 from "@/assets/items/bakery-2.jpg";
import hotelItem from "@/assets/items/hotel-1.jpg";
import coverTech from "@/assets/cover-tech.jpg";

/* ───────────────────────── Store Top Bar ───────────────────────── */

export function StoreTopBar({
  vendor,
  mode = "standard",
}: {
  vendor: Vendor;
  mode?: "standard" | "builder" | "hotel" | "product";
}) {
  const t = vendor.theme;
  const s = useApp();
  const saved = s.favorites.includes(vendor.slug);
  const count = s.cart.reduce((a, l) => a + l.qty, 0);

  const share = async () => {
    const url = window.location.origin + "/store/" + vendor.slug;
    try {
      if (navigator.share) {
        await navigator.share({ title: vendor.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Store link copied");
      }
    } catch {
      // Sharing was cancelled or unavailable.
    }
  };

  const navItems =
    mode === "product"
      ? [
          { label: "Item", target: "product-info", active: true },
          { label: "Reviews", target: "reviews", active: false },
          { label: "Related", target: "related", active: false },
          { label: "Visit", target: "visit", active: false },
        ]
      : mode === "hotel"
        ? [
            { label: "Rooms", target: "hotel-rooms", active: true },
            { label: "Experience", target: "hotel-experience", active: false },
            { label: "Visit", target: "visit", active: false },
          ]
        : mode === "builder"
          ? [
              { label: "Shop", target: "catalogue", active: true },
              { label: "Why us", target: "why-us", active: false },
              { label: "Meal kit", target: "meal-builder", active: false },
              { label: "Visit", target: "visit", active: false },
            ]
          : [
              { label: "Shop", target: "catalogue", active: true },
              { label: "Reviews", target: "reviews", active: false },
              { label: "About", target: "about", active: false },
              { label: "Visit", target: "visit", active: false },
            ];

  const handleJump = (target: string) => {
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    window.location.hash = `#${target}`;
  };

  return (
    <header
      className="store-topbar fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300"
      style={{
        background: `${t.bg}e6`,
        borderColor: `${t.line}80`,
        color: t.ink,
        paddingTop: "env(safe-area-inset-top, 0px)",
      }}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-8">
        {/* Left: Brand & Back */}
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/marketplace"
            aria-label="Back to marketplace"
            className="grid size-9 shrink-0 place-items-center rounded-full border transition-all hover:-translate-x-0.5 hover:bg-black/5"
            style={{ borderColor: t.line, background: "transparent" }}
          >
            <ChevronLeft className="size-4" strokeWidth={2} />
          </Link>
          
          <div className="flex min-w-0 items-center gap-2.5">
            {vendor.logo ? (
              <img
                src={vendor.logo}
                alt=""
                className="size-9 shrink-0 rounded-full border object-cover"
                style={{ borderColor: t.line }}
              />
            ) : (
              <span
                className="grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-bold"
                style={{ background: t.accent, color: t.accentInk, fontFamily: t.heading }}
              >
                {vendor.monogram}
              </span>
            )}
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-[13px] font-bold tracking-tight sm:text-sm">
                {vendor.name}
              </span>
              <span className="truncate text-[9px] font-semibold uppercase tracking-[0.16em] opacity-50">
                {vendor.categoryLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Navigation (Desktop) */}
        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Store navigation">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleJump(item.target)}
              className={[
                "rounded-full px-4 py-2 text-[11px] font-bold tracking-wide transition-all duration-200",
                item.active ? "shadow-sm" : "hover:bg-black/5 opacity-60 hover:opacity-100"
              ].join(" ")}
              style={
                item.active
                  ? { background: t.ink, color: t.bg }
                  : { color: t.ink }
              }
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-2">
          <Link
            to="/messages"
            search={{ v: vendor.slug }}
            aria-label="Chat with store"
            className="inline-flex size-9 items-center justify-center rounded-full border transition-all hover:bg-black/5 sm:w-auto sm:px-3.5"
            style={{ borderColor: t.line }}
          >
            <MessageCircle className="size-4" strokeWidth={1.8} />
            <span className="ml-1.5 hidden text-[11px] font-semibold sm:inline">Chat</span>
          </Link>
          
          <button
            type="button"
            onClick={share}
            aria-label="Share store"
            className="hidden size-9 items-center justify-center rounded-full border transition-all hover:bg-black/5 sm:inline-flex sm:w-auto sm:px-3.5"
            style={{ borderColor: t.line }}
          >
            <Share2 className="size-4" strokeWidth={1.8} />
            <span className="ml-1.5 hidden text-[11px] font-semibold md:inline">Share</span>
          </button>

          <button
            type="button"
            onClick={() => {
              app.toggleFavorite(vendor.slug);
              toast.success(saved ? "Removed from favourites" : "Saved to favourites");
            }}
            aria-label={saved ? "Remove from favourites" : "Save store"}
            className="inline-flex size-9 items-center justify-center rounded-full border transition-all hover:bg-black/5 sm:w-auto sm:px-3.5"
            style={{
              borderColor: saved ? t.accent : t.line,
              background: saved ? `${t.accent}10` : "transparent",
              color: saved ? t.accent : t.ink,
            }}
          >
            <Heart className={`size-4 ${saved ? "fill-current" : ""}`} strokeWidth={1.8} />
            <span className="ml-1.5 hidden text-[11px] font-semibold md:inline">
              {saved ? "Saved" : "Save"}
            </span>
          </button>

          <Link
            to="/cart"
            aria-label={`Shopping bag, ${count} items`}
            className="ml-1 inline-flex h-9 items-center justify-center gap-2 rounded-full px-4 text-[11px] font-bold transition-transform hover:scale-105 active:scale-95"
            style={{ background: t.accent, color: t.accentInk }}
          >
            <ShoppingBag className="size-4" strokeWidth={2.2} />
            <span className="tabular-nums">{count}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ───────────────────────── Store Footer ───────────────────────── */

export function StoreFooter({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;
  const { user } = useApp();
  if (user) return null;
  
  return (
    <footer
      id="visit"
      className="store-footer mt-16 scroll-mt-28 border-t"
      style={{
        borderColor: t.line,
        color: t.ink,
        background: t.bg,
      }}
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 sm:px-8 md:grid-cols-12 lg:px-10">
        {/* Brand */}
        <div className="md:col-span-5 lg:col-span-4">
          <div className="flex items-center gap-3">
            {vendor.logo ? (
              <img
                src={vendor.logo}
                alt={`${vendor.name} logo`}
                className="size-10 shrink-0 rounded-full object-contain"
              />
            ) : (
              <span
                className="grid size-10 shrink-0 place-items-center rounded-full text-xs font-semibold"
                style={{
                  background: t.accent,
                  color: t.accentInk,
                  fontFamily: t.heading,
                }}
              >
                {vendor.monogram}
              </span>
            )}
            <div>
              <p className="text-lg font-bold tracking-tight" style={{ fontFamily: t.heading }}>
                {vendor.name}
              </p>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] opacity-50">
                Official Peniel Store
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-sm text-[13px] leading-7 opacity-60">
            {vendor.about}
          </p>

          <div className="mt-6">
            <StoreBadges vendor={vendor} />
          </div>
        </div>

        {/* Location */}
        <div className="md:col-span-3 lg:col-span-3 lg:col-start-7">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">
            Find Us
          </p>
          <div className="flex items-start gap-3 text-sm leading-6 opacity-75">
            <MapPin className="mt-0.5 size-4 shrink-0" style={{ color: t.accent }} />
            <span>{vendor.location}</span>
          </div>
          <div className="mt-3 flex items-start gap-3 text-sm leading-6 opacity-75">
            <Clock className="mt-0.5 size-4 shrink-0" style={{ color: t.accent }} />
            <span>{vendor.hours}</span>
          </div>
        </div>

        {/* Contact */}
        <div className="md:col-span-4 lg:col-span-3">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">
            Get in Touch
          </p>
          <Link
            to="/messages"
            search={{ v: vendor.slug }}
            className="inline-flex min-h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-opacity hover:opacity-80"
            style={{ background: t.soft, color: t.ink }}
          >
            <MessageCircle className="size-4" style={{ color: t.accent }} />
            Chat with us
            <ArrowUpRight className="size-3.5 opacity-50" />
          </Link>
          <p className="mt-4 max-w-xs text-[11px] leading-6 opacity-45">
            Your contact details stay private. All conversations are protected by Peniel.
          </p>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: t.line }}>
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-6 py-6 text-[11px] font-medium opacity-50 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© {new Date().getFullYear()} {vendor.name}. All rights reserved.</p>
          <Link to="/" className="transition-opacity hover:opacity-100 flex items-center gap-1.5">
            Powered by Peniel <span className="size-1 rounded-full bg-current" /> Secured by Peniel Pay
          </Link>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────── Store Badges ───────────────────────── */

export function StoreBadges({ vendor }: { vendor: Vendor }) {
  const t = vendor.theme;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {vendor.verified && (
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider"
          style={{ background: `${t.accent}12`, color: t.accent }}
        >
          <BadgeCheck className="size-3.5" strokeWidth={2.5} />
          Verified
        </span>
      )}

      <span 
        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold"
        style={{ borderColor: t.line, background: t.bg }}
      >
        <Star className="size-3.5" style={{ color: "#F59E0B", fill: "#F59E0B" }} />
        <span className="tabular-nums">{vendor.rating}</span>
        <span className="font-normal opacity-50">({vendor.reviews})</span>
      </span>

      {vendor.orders && !/^new on peniel$/i.test(vendor.orders) && (
        <span 
          className="hidden items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold sm:inline-flex"
          style={{ borderColor: t.line, background: t.bg }}
        >
          <Package className="size-3.5 opacity-50" />
          {vendor.orders}
        </span>
      )}
    </div>
  );
}

/* ───────────────────────── Group Tabs ───────────────────────── */

export function GroupTabs({ vendor, active = 0 }: { vendor: Vendor; active?: number }) {
  const t = vendor.theme;

  return (
    <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-2 sm:pb-0">
      {vendor.groups.map((g, i) => (
        <span
          key={g}
          className={[
            "shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-[11px] font-bold tracking-wide whitespace-nowrap transition-all duration-200",
            i === active ? "shadow-sm" : "border hover:bg-black/5"
          ].join(" ")}
          style={
            i === active
              ? { background: t.ink, color: t.bg, border: `1px solid ${t.ink}` }
              : { borderColor: t.line, background: "transparent", color: t.ink, opacity: 0.6 }
          }
        >
          {g}
        </span>
      ))}
    </div>
  );
}

/* ───────────────────────── Item Link ───────────────────────── */

export function ItemLink({
  vendor,
  product,
  children,
  className,
  style,
}: {
  vendor: Vendor;
  product: Product;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Link
      to="/store/$slug/product/$id"
      params={{
        slug: vendor.slug,
        id: product.id,
      }}
      className={className}
      style={style}
    >
      {children}
    </Link>
  );
}

/* ───────────────────────── Item Art ───────────────────────── */

export function ItemArt({
  vendor,
  seed,
  className,
  label,
  image,
}: {
  vendor: Vendor;
  seed: number;
  className?: string;
  label?: string;
  image?: string | undefined;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const isDemoVendor = !!getVendor(vendor.slug);
  
  const images: Record<Vendor["type"], string[]> = {
    restaurant: [restaurantItem1, restaurantItem2],
    "fresh-food": [freshFoodItem1, freshFoodItem2],
    beauty: [beautyItem1, beautyItem2],
    fashion: [fashionItem1, fashionItem2],
    bakery: [bakeryItem1, bakeryItem2],
    hotel: [hotelItem],
    electronics: [coverTech],
  };
  
  const gallery = images[vendor.type];
  const fallbackImage = isDemoVendor
    ? (gallery[Math.abs(seed) % gallery.length] ?? vendor.cover)
    : undefined;
    
  const src = image || fallbackImage;
  const showImage = Boolean(src) && failedSrc !== src;

  if (!showImage) {
    return (
      <div
        role="img"
        aria-label={label ? `${label} image unavailable` : "Product image unavailable"}
        className={
          "flex items-center justify-center overflow-hidden bg-black/5 " +
          (className ?? "")
        }
        style={{ borderRadius: vendor.theme.radius }}
      >
        <span
          className="grid size-12 place-items-center rounded-2xl border bg-white/50 backdrop-blur-sm"
          style={{
            color: vendor.theme.accent,
            borderColor: `${vendor.theme.accent}20`,
          }}
        >
          <Package className="size-5" strokeWidth={1.5} />
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={label ?? `${vendor.name} product`}
      loading="lazy"
      className={"block size-full object-cover " + (className ?? "")}
      style={{ borderRadius: vendor.theme.radius }}
      onError={() => setFailedSrc(src ?? null)}
    />
  );
}

/* ───────────────────────── Price ───────────────────────── */

export function Price({ value, vendor }: { value: number; vendor: Vendor }) {
  return (
    <span className="text-[15px] font-bold tabular-nums tracking-tight" style={{ color: vendor.theme.accent }}>
      {naira(value)}
    </span>
  );
}