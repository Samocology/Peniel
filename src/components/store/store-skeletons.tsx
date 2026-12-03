import { Skeleton } from "@/components/ui/skeleton";
import type { StoreLayout, Vendor } from "@/lib/data";
import { resolveStorefrontTheme } from "@/lib/storefront";
import type { Catalog, StoreTemplate } from "@/lib/templates";

export function StoreHeroSkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section
      className="relative isolate min-h-screen overflow-hidden"
      style={{ background: theme.bg }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/65 to-black/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
      <div className="mx-auto flex min-h-screen max-w-[1440px] items-center px-5 pb-20 pt-20 sm:px-10 lg:px-16">
        <div className="max-w-3xl text-white animate-pulse">
          <Skeleton
            className="h-6 w-32 rounded-full"
            style={{ background: "rgba(255,255,255,0.2)" }}
          />
          <Skeleton className="mt-6 h-12 w-3/4" style={{ background: "rgba(255,255,255,0.15)" }} />
          <Skeleton className="mt-4 h-6 w-1/2" style={{ background: "rgba(255,255,255,0.1)" }} />
          <Skeleton className="mt-5 h-5 w-5/6" style={{ background: "rgba(255,255,255,0.1)" }} />
          <div className="mt-9 flex flex-wrap gap-3">
            <Skeleton
              className="h-12 w-40 rounded-full"
              style={{ background: "rgba(255,255,255,0.15)" }}
            />
            <Skeleton
              className="h-12 w-32 rounded-full border"
              style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.3)" }}
            />
          </div>
          <div
            className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t pt-6"
            style={{ borderColor: "rgba(255,255,255,0.2)" }}
          >
            <Skeleton className="h-5 w-28" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-32" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-36" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-40" style={{ background: "rgba(255,255,255,0.1)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function BuilderHeroSkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section
      className="relative isolate overflow-hidden px-5 pb-16 pt-24 sm:px-8 sm:pb-22 sm:pt-28 lg:pb-28"
      style={{ background: theme.soft }}
    >
      <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div className="max-w-3xl animate-pulse">
          <Skeleton className="h-6 w-36 rounded-full border" style={{ borderColor: theme.line }} />
          <Skeleton className="mt-6 h-14 w-3/4" style={{ background: theme.ink }} />
          <Skeleton className="mt-4 h-8 w-1/2" style={{ background: theme.accent }} />
          <Skeleton className="mt-3 h-6 w-5/6" style={{ background: theme.ink }} />
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Skeleton
              className="h-10 w-36 rounded-full border"
              style={{ borderColor: theme.line }}
            />
            <Skeleton
              className="h-10 w-28 rounded-full border"
              style={{ borderColor: theme.line }}
            />
            <Skeleton
              className="h-10 w-32 rounded-full border"
              style={{ borderColor: theme.accent }}
            />
          </div>
          <Skeleton className="mt-8 h-12 w-44 rounded-full" style={{ background: theme.accent }} />
        </div>
        <div className="hidden lg:block">
          <Skeleton
            className="h-80 w-full rounded-2xl border"
            style={{ borderColor: theme.line }}
          />
        </div>
      </div>
    </section>
  );
}

export function EditorialHeroSkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section
      className="relative isolate min-h-screen overflow-hidden"
      style={{ background: theme.bg }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/65 to-black/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
      <div className="mx-auto flex min-h-screen max-w-[1440px] items-center px-5 pb-20 pt-20 sm:px-10 lg:px-16">
        <div className="max-w-3xl text-white animate-pulse">
          <Skeleton
            className="h-6 w-32 rounded-full"
            style={{ background: "rgba(255,255,255,0.2)" }}
          />
          <Skeleton className="mt-6 h-12 w-3/4" style={{ background: "rgba(255,255,255,0.15)" }} />
          <Skeleton className="mt-4 h-6 w-1/2" style={{ background: "rgba(255,255,255,0.1)" }} />
          <Skeleton className="mt-5 h-5 w-5/6" style={{ background: "rgba(255,255,255,0.1)" }} />
          <div className="mt-9 flex flex-wrap gap-3">
            <Skeleton
              className="h-12 w-40 rounded-full"
              style={{ background: "rgba(255,255,255,0.15)" }}
            />
            <Skeleton
              className="h-12 w-32 rounded-full border"
              style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.3)" }}
            />
          </div>
          <div
            className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t pt-6"
            style={{ borderColor: "rgba(255,255,255,0.2)" }}
          >
            <Skeleton className="h-5 w-28" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-32" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-36" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-40" style={{ background: "rgba(255,255,255,0.1)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function GalleryHeroSkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section className="relative isolate overflow-hidden" style={{ background: theme.soft }}>
      <div className="aspect-[16/9] max-h-[600px]">
        <Skeleton className="h-full w-full" style={{ background: theme.bg }} />
      </div>
      <div className="mx-auto flex min-h-[300px] max-w-7xl items-end px-5 pb-16 pt-16 sm:px-10 lg:px-16">
        <div className="max-w-3xl animate-pulse">
          <Skeleton className="h-6 w-36 rounded-full" style={{ background: theme.accent }} />
          <Skeleton className="mt-6 h-14 w-3/4" style={{ background: theme.ink }} />
          <Skeleton className="mt-4 h-8 w-1/2" style={{ background: theme.accent }} />
          <Skeleton className="mt-3 h-6 w-5/6" style={{ background: theme.ink }} />
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Skeleton
              className="h-10 w-36 rounded-full border"
              style={{ borderColor: theme.line }}
            />
            <Skeleton
              className="h-10 w-28 rounded-full border"
              style={{ borderColor: theme.line }}
            />
            <Skeleton
              className="h-10 w-32 rounded-full border"
              style={{ borderColor: theme.accent }}
            />
          </div>
          <Skeleton className="mt-8 h-12 w-44 rounded-full" style={{ background: theme.accent }} />
        </div>
      </div>
    </section>
  );
}

export function PlayfulHeroSkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section
      className="mx-auto max-w-6xl px-4 pb-16 pt-22 text-center sm:px-6 sm:pb-24 sm:pt-28"
      style={{ background: theme.soft }}
    >
      <div
        className="mx-auto mb-6 grid size-14 place-items-center rounded-2xl animate-pulse"
        style={{ background: theme.accent }}
      />
      <Skeleton className="h-5 w-32 mx-auto" style={{ background: theme.accent }} />
      <Skeleton className="mt-5 h-14 w-3/4 mx-auto" style={{ background: theme.ink }} />
      <Skeleton className="mt-4 h-6 w-1/2 mx-auto" style={{ background: theme.accent }} />
      <div className="mt-7 flex justify-center">
        <Skeleton className="h-10 w-40 rounded-full border" style={{ borderColor: theme.line }} />
      </div>
      <Skeleton
        className="mt-8 h-12 w-44 rounded-full mx-auto"
        style={{ background: theme.accent }}
      />
    </section>
  );
}

export function GridHeroSkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section
      className="store-hero store-hero-poster relative overflow-hidden pt-12"
      style={{ background: theme.bg }}
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        <div
          className="grid items-stretch gap-0 overflow-hidden rounded-[1.5rem]"
          style={{ background: theme.soft }}
        >
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14 animate-pulse">
            <Skeleton className="h-6 w-36 rounded-full" style={{ background: theme.accent }} />
            <Skeleton className="mt-4 h-14 w-3/4" style={{ background: theme.ink }} />
            <Skeleton className="mt-3 h-8 w-1/2" style={{ background: theme.accent }} />
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Skeleton
                className="h-10 w-36 rounded-full border"
                style={{ borderColor: theme.line }}
              />
              <Skeleton
                className="h-10 w-32 rounded-full border"
                style={{ borderColor: theme.accent }}
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Skeleton className="h-12 w-44 rounded-xl" style={{ background: theme.accent }} />
              <Skeleton
                className="h-12 w-36 rounded-xl border"
                style={{ borderColor: theme.line }}
              />
            </div>
          </div>
          <div className="aspect-[4/3]">
            <Skeleton className="h-full w-full" style={{ background: theme.bg }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReservationHeroSkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section className="relative isolate min-h-[570px] overflow-hidden bg-[#101814] sm:min-h-[620px] lg:min-h-[660px]">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101814]/95 via-[#101814]/65 to-[#101814]/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101814]/75 via-transparent to-[#101814]/15" />
      <div className="mx-auto flex min-h-[570px] max-w-[1440px] items-center px-5 pb-20 pt-20 sm:min-h-[620px] sm:px-10 lg:min-h-[660px] lg:px-16">
        <div className="max-w-3xl text-white animate-pulse">
          <Skeleton
            className="h-6 w-40 rounded-full border"
            style={{ borderColor: "rgba(255,255,255,0.2)" }}
          />
          <Skeleton className="mt-4 h-12 w-3/4" style={{ background: "rgba(255,255,255,0.15)" }} />
          <Skeleton className="mt-6 h-14 w-3/4" style={{ background: "rgba(255,255,255,0.1)" }} />
          <Skeleton className="mt-6 h-5 w-5/6" style={{ background: "rgba(255,255,255,0.1)" }} />
          <div className="mt-8 flex flex-wrap gap-3">
            <Skeleton
              className="h-12 w-48 rounded-full"
              style={{ background: "rgba(255,255,255,0.15)" }}
            />
            <Skeleton
              className="h-12 w-40 rounded-full border"
              style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.3)" }}
            />
          </div>
          <div
            className="mt-9 flex flex-wrap gap-x-7 gap-y-4 border-t pt-6"
            style={{ borderColor: "rgba(255,255,255,0.2)" }}
          >
            <Skeleton className="h-5 w-32" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-28" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-36" style={{ background: "rgba(255,255,255,0.1)" }} />
            <Skeleton className="h-5 w-24" style={{ background: "rgba(255,255,255,0.1)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CatalogueSkeleton({
  theme,
  variant = "cards",
}: {
  theme: Vendor["theme"];
  variant?: Catalog;
}) {
  const card = (key: string, className = "", imageClass = "aspect-square") => (
    <div
      key={key}
      className={`overflow-hidden border ${className}`}
      style={{ borderColor: theme.line, borderRadius: theme.radius, background: theme.bg }}
    >
      <Skeleton className={`${imageClass} w-full`} style={{ background: theme.soft }} />
      <div className="space-y-3 p-4">
        <Skeleton className="h-4 w-1/3" style={{ background: theme.ink }} />
        <Skeleton className="h-4 w-1/2" style={{ background: theme.ink }} />
        <Skeleton className="h-6 w-24" style={{ background: theme.accent }} />
      </div>
    </div>
  );
  const rows = Array.from({ length: 8 });

  return (
    <section
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"
      style={{ background: theme.soft }}
    >
      <div className="mb-9 flex animate-pulse flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Skeleton className="h-5 w-40" style={{ background: theme.accent }} />
          <Skeleton className="mt-4 h-10 w-1/2" style={{ background: theme.ink }} />
          <Skeleton className="mt-3 h-6 w-3/4" style={{ background: theme.ink }} />
        </div>
        <Skeleton className="h-10 w-32 rounded-full border" style={{ borderColor: theme.line }} />
      </div>
      {variant === "list" && (
        <div className="space-y-10">
          {[0, 1, 2].map((group) => (
            <div key={group}>
              <Skeleton className="mb-4 h-6 w-40" style={{ background: theme.ink }} />
              <div className="space-y-3">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="flex overflow-hidden rounded-2xl border"
                    style={{ borderColor: theme.line, background: theme.bg }}
                  >
                    <Skeleton
                      className="h-28 w-28 shrink-0 sm:h-32 sm:w-44"
                      style={{ background: theme.soft }}
                    />
                    <div className="flex flex-1 flex-col justify-center gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-36" style={{ background: theme.ink }} />
                        <Skeleton
                          className="h-4 w-52 max-w-full"
                          style={{ background: theme.soft }}
                        />
                      </div>
                      <Skeleton className="h-6 w-24" style={{ background: theme.accent }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {variant === "masonry" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[180px]">
          {rows.map((_, index) =>
            card(
              `masonry-${index}`,
              index % 3 === 0 ? "lg:row-span-2" : index % 3 === 1 ? "lg:col-span-2" : "",
              index % 3 === 0 ? "min-h-[280px] lg:h-full" : "aspect-[4/3]",
            ),
          )}
        </div>
      )}
      {variant === "rail" && (
        <div className="space-y-10">
          {[0, 1, 2].map((group) => (
            <div key={group}>
              <Skeleton className="mb-4 h-6 w-44" style={{ background: theme.ink }} />
              <div className="flex gap-4 overflow-hidden pb-3">
                {[0, 1, 2, 3].map((item) =>
                  card(`rail-${group}-${item}`, "w-56 shrink-0 sm:w-64", "aspect-[4/3]"),
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      {variant === "board" && (
        <div
          className="grid gap-6 rounded-2xl border p-4 sm:grid-cols-2 sm:p-6 lg:gap-10 lg:p-10"
          style={{ background: theme.soft, borderColor: theme.line }}
        >
          {[0, 1, 2, 3].map((group) => (
            <div key={group}>
              <Skeleton
                className="mb-4 h-6 w-36 border-b pb-3"
                style={{ background: theme.ink, borderColor: theme.accent }}
              />
              <div className="space-y-5">
                {[0, 1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Skeleton className="h-4 w-1/3" style={{ background: theme.ink }} />
                    <Skeleton className="h-px flex-1" style={{ background: theme.line }} />
                    <Skeleton className="h-4 w-16" style={{ background: theme.accent }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {variant === "bento" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[200px]">
          {rows.map((_, index) =>
            card(
              `bento-${index}`,
              index === 0 ? "sm:col-span-2 md:row-span-2" : index === 3 ? "sm:col-span-2" : "",
              "h-full min-h-[180px]",
            ),
          )}
        </div>
      )}
      {variant === "polaroid" && (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {rows.map((_, index) =>
            card(`polaroid-${index}`, "p-2.5 pb-4 sm:p-3 sm:pb-5", "aspect-square rounded-xl"),
          )}
        </div>
      )}
      {variant === "cards" && (
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {rows.map((_, index) => card(`card-${index}`, "", "aspect-square"))}
        </div>
      )}
    </section>
  );
}

export function ComposedHeroSkeleton({
  theme,
  variant,
}: {
  theme: Vendor["theme"];
  variant: string;
}) {
  const variants: Record<string, React.ReactElement> = {
    centered: (
      <section
        className="relative isolate overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
        style={{ background: theme.soft }}
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 animate-pulse">
          <Skeleton
            className="h-6 w-36 mx-auto rounded-full"
            style={{ background: theme.accent }}
          />
          <Skeleton className="mt-5 h-12 w-3/4 mx-auto" style={{ background: theme.ink }} />
          <Skeleton className="mt-4 h-6 w-1/2 mx-auto" style={{ background: theme.accent }} />
          <div className="mt-8 flex justify-center gap-3">
            <Skeleton className="h-12 w-40 rounded-full" style={{ background: theme.accent }} />
            <Skeleton
              className="h-12 w-36 rounded-full border"
              style={{ borderColor: theme.line }}
            />
          </div>
        </div>
      </section>
    ),
    banner: (
      <section className="relative isolate overflow-hidden" style={{ background: theme.bg }}>
        <div className="aspect-[16/5] max-h-[400px]">
          <Skeleton className="h-full w-full" style={{ background: theme.soft }} />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="mx-auto flex h-full max-w-7xl items-end px-5 pb-12 sm:px-10 lg:px-16">
          <div className="max-w-3xl text-white animate-pulse">
            <Skeleton className="h-6 w-36 rounded-full" style={{ background: theme.accent }} />
            <Skeleton className="mt-5 h-10 w-3/4" style={{ background: "white" }} />
            <Skeleton className="mt-4 h-6 w-1/2" style={{ background: "rgba(255,255,255,0.7)" }} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Skeleton className="h-12 w-40 rounded-full" style={{ background: theme.accent }} />
              <Skeleton
                className="h-12 w-36 rounded-full border"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  borderColor: "rgba(255,255,255,0.3)",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    ),
    poster: (
      <section className="relative isolate overflow-hidden pt-12" style={{ background: theme.bg }}>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
          <div
            className="grid items-stretch gap-0 overflow-hidden rounded-[1.5rem]"
            style={{ background: theme.soft }}
          >
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14 animate-pulse">
              <Skeleton className="h-6 w-36 rounded-full" style={{ background: theme.accent }} />
              <Skeleton className="mt-4 h-14 w-3/4" style={{ background: theme.ink }} />
              <Skeleton className="mt-3 h-8 w-1/2" style={{ background: theme.accent }} />
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Skeleton
                  className="h-10 w-36 rounded-full border"
                  style={{ borderColor: theme.line }}
                />
                <Skeleton
                  className="h-10 w-32 rounded-full border"
                  style={{ borderColor: theme.accent }}
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Skeleton className="h-12 w-44 rounded-xl" style={{ background: theme.accent }} />
                <Skeleton
                  className="h-12 w-36 rounded-xl border"
                  style={{ borderColor: theme.line }}
                />
              </div>
            </div>
            <div className="aspect-[4/3]">
              <Skeleton className="h-full w-full" style={{ background: theme.bg }} />
            </div>
          </div>
        </div>
      </section>
    ),
    minimal: (
      <section
        className="relative isolate overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
        style={{ background: theme.bg }}
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 animate-pulse">
          <Skeleton
            className="h-6 w-36 mx-auto rounded-full"
            style={{ background: theme.accent }}
          />
          <Skeleton className="mt-5 h-12 w-3/4 mx-auto" style={{ background: theme.ink }} />
          <Skeleton className="mt-4 h-6 w-1/2 mx-auto" style={{ background: theme.accent }} />
          <div className="mt-8 flex justify-center gap-3">
            <Skeleton className="h-12 w-40 rounded-full" style={{ background: theme.accent }} />
            <Skeleton
              className="h-12 w-36 rounded-full border"
              style={{ borderColor: theme.line }}
            />
          </div>
        </div>
      </section>
    ),
    magazine: (
      <section
        className="relative isolate overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
        style={{ background: theme.bg }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 animate-pulse">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <Skeleton className="h-6 w-36" style={{ background: theme.accent }} />
              <Skeleton className="mt-5 h-14 w-3/4" style={{ background: theme.ink }} />
              <Skeleton className="mt-4 h-6 w-1/2" style={{ background: theme.accent }} />
              <div className="mt-8 flex flex-wrap gap-3">
                <Skeleton className="h-12 w-40 rounded-full" style={{ background: theme.accent }} />
                <Skeleton
                  className="h-12 w-36 rounded-full border"
                  style={{ borderColor: theme.line }}
                />
              </div>
            </div>
            <div className="aspect-[4/5]">
              <Skeleton
                className="h-full w-full rounded-[1.5rem]"
                style={{ background: theme.soft }}
              />
            </div>
          </div>
        </div>
      </section>
    ),
    marquee: (
      <section
        className="relative isolate overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
        style={{ background: theme.soft }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 animate-pulse">
          <div className="mb-8 h-6 w-48" style={{ background: theme.accent }} />
          <div className="flex items-center gap-4 overflow-x-auto pb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-48 h-24 rounded-xl"
                style={{ background: theme.bg }}
              />
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <Skeleton className="h-12 w-3/4" style={{ background: theme.ink }} />
              <Skeleton className="mt-4 h-6 w-1/2" style={{ background: theme.accent }} />
              <div className="mt-8 flex flex-wrap gap-3">
                <Skeleton className="h-12 w-40 rounded-full" style={{ background: theme.accent }} />
                <Skeleton
                  className="h-12 w-36 rounded-full border"
                  style={{ borderColor: theme.line }}
                />
              </div>
            </div>
            <div className="aspect-square">
              <Skeleton
                className="h-full w-full rounded-[1.5rem]"
                style={{ background: theme.bg }}
              />
            </div>
          </div>
        </div>
      </section>
    ),
    split: (
      <section
        className="relative isolate overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
        style={{ background: theme.bg }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 animate-pulse">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <Skeleton className="h-6 w-36" style={{ background: theme.accent }} />
              <Skeleton className="mt-5 h-14 w-3/4" style={{ background: theme.ink }} />
              <Skeleton className="mt-4 h-6 w-1/2" style={{ background: theme.accent }} />
              <div className="mt-8 flex flex-wrap gap-3">
                <Skeleton className="h-12 w-40 rounded-full" style={{ background: theme.accent }} />
                <Skeleton
                  className="h-12 w-36 rounded-full border"
                  style={{ borderColor: theme.line }}
                />
              </div>
            </div>
            <div className="aspect-square">
              <Skeleton
                className="h-full w-full rounded-[1.5rem]"
                style={{ background: theme.soft }}
              />
            </div>
          </div>
        </div>
      </section>
    ),
  };

  return variants[variant] || variants["centered"];
}

function SignatureHeroSkeleton({ layout, theme }: { layout: StoreLayout; theme: Vendor["theme"] }) {
  switch (layout) {
    case "builder":
      return <BuilderHeroSkeleton theme={theme} />;
    case "editorial":
      return <EditorialHeroSkeleton theme={theme} />;
    case "gallery":
      return <GalleryHeroSkeleton theme={theme} />;
    case "playful":
      return <PlayfulHeroSkeleton theme={theme} />;
    case "reservation":
      return <ReservationHeroSkeleton theme={theme} />;
    case "grid":
      return <GridHeroSkeleton theme={theme} />;
    case "cinematic":
    default:
      return <StoreHeroSkeleton theme={theme} />;
  }
}

function StoreTrustSkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section className="border-y" style={{ borderColor: theme.line, background: theme.soft }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 px-4 sm:grid-cols-3 sm:px-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="flex items-start gap-3 border-t py-5 first:border-t-0 sm:border-t-0 sm:px-5 sm:py-7"
            style={{ borderColor: theme.line }}
          >
            <Skeleton
              className="size-10 shrink-0 rounded-xl border"
              style={{ borderColor: theme.line, background: theme.bg }}
            />
            <div className="space-y-2 pt-1">
              <Skeleton className="h-3 w-24" style={{ background: theme.accent }} />
              <Skeleton className="h-4 w-36 max-w-full" style={{ background: theme.ink }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StoreStorySkeleton({ theme }: { theme: Vendor["theme"] }) {
  return (
    <section className="border-y" style={{ borderColor: theme.line, background: theme.soft }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-[1fr_0.7fr] md:items-center md:gap-16">
        <div className="space-y-5">
          <Skeleton className="h-4 w-32" style={{ background: theme.accent }} />
          <Skeleton className="h-10 w-4/5" style={{ background: theme.ink }} />
          <Skeleton className="h-4 w-full" style={{ background: theme.ink }} />
          <Skeleton className="h-4 w-5/6" style={{ background: theme.ink }} />
          <Skeleton className="h-4 w-2/3" style={{ background: theme.ink }} />
        </div>
        <div
          className="space-y-5 rounded-2xl border p-6 sm:p-9"
          style={{ background: theme.bg, borderColor: theme.line }}
        >
          <Skeleton className="size-12 rounded-xl" style={{ background: theme.soft }} />
          <Skeleton className="h-4 w-32" style={{ background: theme.accent }} />
          <Skeleton className="h-8 w-4/5" style={{ background: theme.ink }} />
          <Skeleton className="h-4 w-full" style={{ background: theme.ink }} />
          <Skeleton className="h-11 w-36 rounded-full" style={{ background: theme.accent }} />
        </div>
      </div>
    </section>
  );
}

export function StorefrontSkeleton({
  vendor,
  template,
}: {
  vendor: Vendor;
  template: StoreTemplate;
}) {
  const theme = resolveStorefrontTheme(template.theme, vendor.themeCustomizations);
  const layout = template.layout ?? vendor.layout;
  const catalog =
    template.kind === "composed"
      ? (template.catalog ?? "cards")
      : layout === "builder"
        ? "list"
        : layout === "gallery"
          ? "masonry"
          : layout === "grid"
            ? "board"
            : layout === "playful"
              ? "polaroid"
              : "cards";

  return (
    <div
      className={`min-h-screen overflow-x-clip antialiased store-template-${template.id}`}
      style={{ background: theme.bg, color: theme.ink }}
      aria-busy="true"
    >
      <p className="sr-only" role="status">
        Loading {vendor.name} storefront
      </p>
      <div aria-hidden="true">
        <header
          className="store-topbar fixed inset-x-0 top-0 z-50 border-b backdrop-blur-2xl"
          style={{ background: `${theme.bg}ed`, borderColor: theme.line, color: theme.ink }}
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-3 py-2.5 sm:px-5 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <Skeleton
                className="size-9 shrink-0 rounded-full"
                style={{ background: theme.soft }}
              />
              <Skeleton className="h-4 w-28 max-w-[30vw]" style={{ background: theme.soft }} />
            </div>
            <div className="hidden items-center gap-3 lg:flex">
              <Skeleton className="h-3 w-12" style={{ background: theme.soft }} />
              <Skeleton className="h-3 w-12" style={{ background: theme.soft }} />
              <Skeleton className="h-3 w-12" style={{ background: theme.soft }} />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="size-9 rounded-full" style={{ background: theme.soft }} />
              <Skeleton className="size-9 rounded-full" style={{ background: theme.soft }} />
            </div>
          </div>
        </header>

        {template.kind === "composed" ? (
          <ComposedHeroSkeleton theme={theme} variant={template.hero ?? "centered"} />
        ) : (
          <SignatureHeroSkeleton layout={layout} theme={theme} />
        )}

        <StoreTrustSkeleton theme={theme} />
        <CatalogueSkeleton theme={theme} variant={catalog} />
        <StoreStorySkeleton theme={theme} />

        <footer className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((column) => (
              <div key={column} className="space-y-3">
                <Skeleton className="h-4 w-32" style={{ background: theme.ink }} />
                <Skeleton className="h-3 w-48 max-w-full" style={{ background: theme.soft }} />
                <Skeleton className="h-3 w-40 max-w-full" style={{ background: theme.soft }} />
              </div>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
