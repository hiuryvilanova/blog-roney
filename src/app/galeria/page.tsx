import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHeader } from "@/components/PageHeader";
import { fetchFlickrGalleryPhotos, flickrConfig } from "@/lib/flickr";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Galeria de fotos",
  description:
    "Fotos de Rôney Nemer no Distrito Federal: agenda, audiências, obras e atividades. Álbum oficial no Flickr.",
  path: "/galeria",
});

export const revalidate = 3600;

export default async function GaleriaPage() {
  const photos = await fetchFlickrGalleryPhotos();

  return (
    <>
      <PageHeader
        title="Galeria"
        description="Registro visual de audiências, visitas, obras e encontros com a população do DF. Fotos sincronizadas do álbum oficial no Flickr."
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Início", href: "/" }, { label: "Galeria" }]}
        />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--color-muted)]">
            {photos.length > 0
              ? `${photos.length} fotos recentes do álbum @${flickrConfig.username}.`
              : "Álbum oficial no Flickr."}
          </p>
          <a
            href={siteConfig.flickr.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition hover:border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/5"
          >
            Ver todas no Flickr →
          </a>
        </div>

        <GalleryGrid photos={photos} flickrProfileUrl={siteConfig.flickr.profileUrl} />
      </div>
    </>
  );
}
