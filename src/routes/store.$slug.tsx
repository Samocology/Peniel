import { createFileRoute, useRouter } from "@tanstack/react-router";
import { z } from "zod";
import { getVendor } from "@/lib/data";
import { defaultTemplateFor, getTemplate } from "@/lib/templates";
import {
  classifyStorefrontLookup,
  mapBackendVendorForLoader,
  resolveStorefrontTheme,
  type StorefrontStatus,
} from "@/lib/storefront";
import { StoreFooter, StoreTopBar } from "@/components/store/store-kit";
import {
  BuilderStore,
  CinematicStore,
  GalleryStore,
  PlayfulStore,
  GridStore,
  EditorialStore,
} from "@/components/store/layouts-a";
import { ReservationStore } from "@/components/store/layouts-b";
import { ComposedStore } from "@/components/store/layouts-c";
import {
  StoreHeroSkeleton,
  BuilderHeroSkeleton,
  EditorialHeroSkeleton,
  GalleryHeroSkeleton,
  PlayfulHeroSkeleton,
  GridHeroSkeleton,
  ReservationHeroSkeleton,
  CatalogueSkeleton,
  ComposedHeroSkeleton,
} from "@/components/store/store-skeletons";

function StoreSkeleton() {
  const { slug } = Route.useParams();
  const staticVendor = getVendor(slug);
  const theme = staticVendor?.theme ?? {
    bg: "#ffffff",
    ink: "#111827",
    accent: "#2563eb",
    accentInk: "#ffffff",
    soft: "#f3f4f6",
    line: "rgba(0,0,0,0.1)",
    radius: "0.75rem",
    heading: "var(--font-display)",
  };

  return (
    <div className="min-h-screen" style={{ background: theme.bg, color: theme.ink }}>
      <StoreTopBar vendor={{ ...theme, name: "Store", slug, verified: false } as any} mode="standard" />
      <StoreHeroSkeleton theme={theme} />
      <CatalogueSkeleton theme={theme} />
      <footer className="border-t px-5 py-8 text-center text-[11px] opacity-55" style={{ borderColor: theme.line }}>
        © {new Date().getFullYear()} Peniel.
      </footer>
    </div>
  );
}

export const Route = createFileRoute("/store/$slug")({
  validateSearch: z.object({ t: z.string().optional() }),
  loader: async ({ params }) => {
    // Supabase (via /api/vendors) is the sole source of truth. We distinguish a
    // genuine missing/unpublished vendor from a temporary backend failure so
    // the UI can show a retry for outages without ever resurrecting demo data.
    try {
      const response = await fetch(`/api/vendors?slug=${params.slug}`, {
        credentials: "same-origin",
        cache: "no-store",
        headers: { "content-type": "application/json" },
      });
      const result: unknown = response.ok ? await response.json() : null;
      const status: StorefrontStatus = classifyStorefrontLookup(
        response.ok,
        response.status,
        result,
      );
      if (status === "ready") {
        const data = (result as { data: Record<string, unknown>[] }).data;
        return { vendor: mapBackendVendorForLoader(data[0]!), status };
      }
      return { vendor: null, status };
    } catch (error) {
      console.error("Could not load vendor from backend in loader:", error);
      return { vendor: null, status: "service_error" as const };
    }
  },
  head: ({ loaderData }) => {
    if (!loaderData?.vendor) {
      return {
        meta: [{ title: "Store unavailable - Peniel" }, { name: "robots", content: "noindex" }],
      };
    }
    const v = loaderData.vendor;
    return {
      meta: [
        { title: `${v.name} - ${v.tagline}` },
        { name: "description", content: v.about.slice(0, 155) },
        { property: "og:title", content: `${v.name} - ${v.tagline}` },
        { property: "og:description", content: v.about.slice(0, 155) },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: StorePage,
  pendingComponent: StoreSkeleton,
});

function StorePage() {
  const { vendor: baseFromLoader, status } = Route.useLoaderData();
  const { slug } = Route.useParams();
  const { t: previewId } = Route.useSearch();
  const router = useRouter();

  const storeBase = baseFromLoader;

  // Temporary backend/API failure → retry experience (never demo data).
  if (status === "service_error") {
    return (
      <div className="min-h-screen" style={{ background: "#ffffff", color: "#111827" }}>
        <StoreTopBar vendor={{ name: "Store", slug, theme: { bg: "#fff", ink: "#111", accent: "#2563eb", accentInk: "#fff", soft: "#f3f4f6", line: "rgba(0,0,0,0.1)", radius: "0.75rem", heading: "var(--font-display)" }, verified: false } as any} mode="standard" />
        <main className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">We couldn’t load this storefront</h1>
          <p className="mt-3 text-sm opacity-60">
            The service is temporarily unavailable. Please try again in a moment.
          </p>
          <button
            type="button"
            onClick={() => void router.invalidate()}
            className="mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Try again
          </button>
        </main>
      </div>
    );
  }

  // Genuine missing vendor (deleted / never existed) or local-store fallback.
  if (!storeBase) {
    return (
      <div className="min-h-screen" style={{ background: "#ffffff", color: "#111827" }}>
        <StoreTopBar vendor={{ name: "Store", slug, theme: { bg: "#fff", ink: "#111", accent: "#2563eb", accentInk: "#fff", soft: "#f3f4f6", line: "rgba(0,0,0,0.1)", radius: "0.75rem", heading: "var(--font-display)" }, verified: false } as any} mode="standard" />
        <main className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">Store unavailable</h1>
          <p className="mt-3 text-sm opacity-60">This storefront could not be found.</p>
        </main>
      </div>
    );
  }

  // Template selection priority: preview param → saved DB template → category default.
  // localStorage is never consulted, so an old value cannot override the DB choice.
  const tpl =
    getTemplate(previewId) ??
    (storeBase.templateId ? getTemplate(storeBase.templateId) : undefined) ??
    defaultTemplateFor(storeBase);

  // Theme: template defaults first, then the vendor's saved DB customizations.
  const vendor = { ...storeBase, theme: resolveStorefrontTheme(tpl.theme, storeBase.themeCustomizations) };

  // Publication is derived from the database publication timestamp only.
  // The ?t= preview param may still render an unpublished design for the vendor.
  const published = storeBase.published === true || Boolean(previewId);
  const paused = storeBase.paused === true;
  const acceptingActivity =
    vendor.fulfilment === "order"
      ? storeBase.acceptingOrders !== false
      : storeBase.acceptingBookings !== false;

  const L = storeBase.layout;
  const topBarMode =
    tpl.kind === "composed"
      ? "standard"
      : L === "reservation"
        ? "hotel"
        : "standard";
  const usesReservationLayout = tpl.kind === "signature" && L === "reservation";
  const body =
    tpl.kind === "composed" ? (
      <ComposedStore vendor={vendor} tpl={tpl} />
    ) : L === "cinematic" ? (
      <CinematicStore vendor={vendor} />
    ) : L === "builder" ? (
      <BuilderStore vendor={vendor} />
    ) : L === "editorial" ? (
      <EditorialStore vendor={vendor} />
    ) : L === "gallery" ? (
      <GalleryStore vendor={vendor} />
    ) : L === "playful" ? (
      <PlayfulStore vendor={vendor} />
    ) : L === "reservation" ? (
      <ReservationStore vendor={vendor} />
    ) : L === "grid" ? (
      <GridStore vendor={vendor} />
    ) : (
      <ComposedStore vendor={vendor} tpl={{ ...tpl, hero: "poster", catalog: "bento" }} />
    );

  return (
    <div className="min-h-screen" style={{ background: vendor.theme.bg, color: vendor.theme.ink }}>
      {previewId && (
        <div className="bg-primary px-4 py-2 text-center text-xs font-semibold text-primary-foreground">
          Previewing “{tpl.name}” design - choose it in onboarding or Store settings
        </div>
      )}
      <StoreTopBar vendor={vendor} mode={topBarMode} />
      {!published ? (
        <main className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">This storefront is unavailable</h1>
          <p className="mt-3 text-sm opacity-70">The business has not published its storefront.</p>
        </main>
      ) : (
        <>
          {(paused || !acceptingActivity) && (
            <div className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
              <p
                className="rounded-xl border px-4 py-3 text-center text-sm font-medium"
                style={{ borderColor: vendor.theme.line, background: vendor.theme.soft }}
              >
                {paused
                  ? `${vendor.name} has temporarily paused this storefront.`
                  : `${vendor.name} is not currently accepting ${vendor.fulfilment === "order" ? "orders" : vendor.fulfilment === "booking" ? "appointments" : "reservations"}.`}
              </p>
            </div>
          )}
          {body}
        </>
      )}
      {usesReservationLayout && <StoreFooter vendor={vendor} />}
    </div>
  );
}
