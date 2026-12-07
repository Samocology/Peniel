import {
  BuilderStore,
  CinematicStore,
  EditorialStore,
  GalleryStore,
} from "@/components/store/layouts-a";
import { ReservationStore } from "@/components/store/layouts-b";
import { ComposedStore } from "@/components/store/layouts-c";
import { type StoreTemplate } from "@/lib/templates";
import { type Vendor } from "@/lib/data";

export function StorefrontDesign({
  vendor,
  template,
}: {
  vendor: Vendor;
  template: StoreTemplate;
}) {
  const layout = template.layout ?? vendor.layout;

  if (template.kind === "composed") {
    return <ComposedStore vendor={vendor} tpl={template} />;
  }
  if (layout === "cinematic") return <CinematicStore vendor={vendor} />;
  if (layout === "builder") return <BuilderStore vendor={vendor} />;
  if (layout === "editorial") return <EditorialStore vendor={vendor} />;
  if (layout === "gallery") return <GalleryStore vendor={vendor} />;
  if (layout === "playful") {
    return (
      <ComposedStore
        vendor={vendor}
        tpl={{ ...template, hero: "centered", catalog: "polaroid" }}
      />
    );
  }
  if (layout === "reservation") return <ReservationStore vendor={vendor} />;
  if (layout === "grid") {
    return (
      <ComposedStore
        vendor={vendor}
        tpl={{ ...template, hero: "poster", catalog: "board" }}
      />
    );
  }

  return (
    <ComposedStore
      vendor={vendor}
      tpl={{ ...template, hero: "poster", catalog: "bento" }}
    />
  );
}
