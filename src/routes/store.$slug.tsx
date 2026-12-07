import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { useEffect, useState } from "react";
import type { Vendor } from "@/lib/data";
import { fetchBackendVendor } from "@/lib/backend-catalog";
import { defaultTemplateFor, getTemplate } from "@/lib/templates";
import {
  classifyStorefrontLookup,
  mapBackendVendorForLoader,
  resolveStorefrontTheme,
  type StorefrontStatus,
} from "@/lib/storefront";
import { StoreFooter, StoreTopBar } from "@/components/store/store-kit";
import { StorefrontDesign } from "@/components/store/storefront-design";
import { StorefrontSkeleton } from "@/components/store/store-skeletons";

const loadStorefront = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    try {
      const endpoint = new URL(
        `/api/vendors?slug=${encodeURIComponent(slug)}`,
        getRequest().url,
      );
      const response = await fetch(endpoint, {
        credentials: "same-origin",
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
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
  });

const storefrontLookups = new Map<string, Promise<Vendor | null>>();

function lookupStorefrontVendor(slug: string) {
  const pending = storefrontLookups.get(slug);
  if (pending) return pending;

  const request = fetchBackendVendor(slug);
  storefrontLookups.set(slug, request);
  void request.then(
    () => {
      if (storefrontLookups.get(slug) === request)
        storefrontLookups.delete(slug);
    },
    () => {
      if (storefrontLookups.get(slug) === request)
        storefrontLookups.delete(slug);
    },
  );
  return request;
}

function StoreSkeleton({
  slug,
  previewTemplateId,
}: {
  slug: string;
  previewTemplateId?: string | undefined;
}) {
  const [vendor, setVendor] = useState<Vendor | null>(null);

  useEffect(() => {
    let cancelled = false;
    void lookupStorefrontVendor(slug)
      .then((result) => {
        if (!cancelled) setVendor(result);
      })
      .catch((error: unknown) => {
        console.error("Could not load storefront skeleton details:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!vendor) {
    return (
      <div
        className="grid min-h-screen place-items-center bg-background text-foreground"
        role="status"
        aria-label="Loading storefront design"
      >
        <span className="size-8 animate-spin rounded-full border-2 border-current border-r-transparent" />
      </div>
    );
  }

  const template =
    getTemplate(previewTemplateId) ??
    (vendor.templateId ? getTemplate(vendor.templateId) : undefined) ??
    defaultTemplateFor(vendor);

  return <StorefrontSkeleton vendor={vendor} template={template} />;
}

function getUnavailableVendor(slug: string): Vendor {
  return {
    name: "Store",
    slug,
    tagline: "",
    about: "",
    type: "restaurant",
    categorySlug: "restaurants",
    categoryLabel: "Restaurant",
    layout: "cinematic",
    cover: "",
    monogram: "S",
    verified: false,
    featured: false,
    rating: 0,
    reviews: 0,
    orders: "",
    location: "",
    hours: "",
    delivery: "",
    phone: "",
    email: "",
    fulfilment: "order",
    status: "unavailable",
    theme: {
      bg: "#fff",
      ink: "#111",
      accent: "#2563eb",
      accentInk: "#fff",
      soft: "#f3f4f6",
      line: "rgba(0,0,0,0.1)",
      radius: "0.75rem",
      heading: "var(--font-display)",
    },
    groups: [],
    products: [],
  };
}

export const Route = createFileRoute("/store/$slug")({
  validateSearch: z.object({ t: z.string().optional() }),
  // Supabase (via /api/vendors) is the source of truth; an explicit server
  // function supplies an absolute same-origin URL during SSR and client loads.
  loader: async ({ params }) => loadStorefront({ data: params.slug }),
  head: ({ loaderData }) => {
    if (!loaderData?.vendor) {
      return {
        meta: [
          { title: "Store unavailable - Peniel" },
          { name: "robots", content: "noindex" },
        ],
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
  pendingComponent: StorePendingSkeleton,
});

function StorePendingSkeleton() {
  const { slug } = Route.useParams();
  const { t: previewTemplateId } = Route.useSearch();
  return <StoreSkeleton slug={slug} previewTemplateId={previewTemplateId} />;
}

function StorePage() {
  const { vendor: baseFromLoader, status } = Route.useLoaderData();
  const { slug } = Route.useParams();
  const { t: previewId } = Route.useSearch();
  const router = useRouter();
  const [clientLookup, setClientLookup] = useState<{
    vendor: Vendor | null;
    status: "ready" | "not_found" | "service_error";
  } | null>(null);

  useEffect(() => {
    if (baseFromLoader || clientLookup) return;

    let cancelled = false;
    void lookupStorefrontVendor(slug)
      .then((vendor) => {
        if (!cancelled) {
          setClientLookup({ vendor, status: vendor ? "ready" : "not_found" });
        }
      })
      .catch((error: unknown) => {
        console.error("Could not verify storefront from the browser:", error);
        if (!cancelled)
          setClientLookup({ vendor: null, status: "service_error" });
      });

    return () => {
      cancelled = true;
    };
  }, [baseFromLoader, clientLookup, slug]);

  const storeBase = baseFromLoader ?? clientLookup?.vendor ?? null;
  const resolvedStatus = baseFromLoader
    ? status
    : (clientLookup?.status ?? "loading");

  if (resolvedStatus === "loading") {
    return <StoreSkeleton slug={slug} previewTemplateId={previewId} />;
  }

  // Temporary backend/API failure → retry experience (never demo data).
  if (resolvedStatus === "service_error") {
    return (
      <div
        className="min-h-screen"
        style={{ background: "#ffffff", color: "#111827" }}
      >
        <StoreTopBar vendor={getUnavailableVendor(slug)} mode="standard" />
        <main className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">
            We couldn’t load this storefront
          </h1>
          <p className="mt-3 text-sm opacity-60">
            The service is temporarily unavailable. Please try again in a
            moment.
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
      <div
        className="min-h-screen"
        style={{ background: "#ffffff", color: "#111827" }}
      >
        <StoreTopBar vendor={getUnavailableVendor(slug)} mode="standard" />
        <main className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">Store unavailable</h1>
          <p className="mt-3 text-sm opacity-60">
            This storefront could not be found.
          </p>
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
  const vendor = {
    ...storeBase,
    theme: resolveStorefrontTheme(tpl.theme, storeBase.themeCustomizations),
  };

  // Publication is derived from the database publication timestamp only.
  // The ?t= preview param may still render an unpublished design for the vendor.
  const published = storeBase.published === true || Boolean(previewId);
  const paused = storeBase.paused === true;
  const acceptingActivity =
    vendor.fulfilment === "order"
      ? storeBase.acceptingOrders !== false
      : storeBase.acceptingBookings !== false;

  const L = tpl.layout ?? storeBase.layout;
  const topBarMode =
    tpl.kind === "composed"
      ? "standard"
      : L === "reservation"
        ? "hotel"
        : "standard";
  const usesReservationLayout = tpl.kind === "signature" && L === "reservation";
  return (
    <div
      className="min-h-screen"
      style={{ background: vendor.theme.bg, color: vendor.theme.ink }}
    >
      {previewId && (
        <div className="bg-primary px-4 py-2 text-center text-xs font-semibold text-primary-foreground">
          Previewing “{tpl.name}” design - choose it in onboarding or Store
          settings
        </div>
      )}
      <StoreTopBar vendor={vendor} mode={topBarMode} />
      {!published ? (
        <main className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">This storefront is unavailable</h1>
          <p className="mt-3 text-sm opacity-70">
            The business has not published its storefront.
          </p>
        </main>
      ) : (
        <>
          {(paused || !acceptingActivity) && (
            <div className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
              <p
                className="rounded-xl border px-4 py-3 text-center text-sm font-medium"
                style={{
                  borderColor: vendor.theme.line,
                  background: vendor.theme.soft,
                }}
              >
                {paused
                  ? `${vendor.name} has temporarily paused this storefront.`
                  : `${vendor.name} is not currently accepting ${vendor.fulfilment === "order" ? "orders" : vendor.fulfilment === "booking" ? "appointments" : "reservations"}.`}
              </p>
            </div>
          )}
          <StorefrontDesign vendor={vendor} template={tpl} />
        </>
      )}
      {tpl.kind === "signature" && <StoreFooter vendor={vendor} />}
    </div>
  );
}
