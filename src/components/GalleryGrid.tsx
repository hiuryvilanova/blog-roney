"use client";

import Image from "next/image";
import { useState } from "react";
import type { FlickrGalleryPhoto } from "@/lib/flickr";

interface GalleryGridProps {
  photos: FlickrGalleryPhoto[];
  flickrProfileUrl: string;
}

export function GalleryGrid({ photos, flickrProfileUrl }: GalleryGridProps) {
  const [active, setActive] = useState<FlickrGalleryPhoto | null>(null);

  if (photos.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
        <p className="text-[var(--color-muted)]">
          Não foi possível carregar as fotos agora. Acesse o álbum completo no Flickr.
        </p>
        <a
          href={flickrProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-light)]"
        >
          Ver no Flickr →
        </a>
      </div>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4">
        {photos.map((photo) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => setActive(photo)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <Image
                src={photo.largeUrl}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização da foto"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
            onClick={() => setActive(null)}
            aria-label="Fechar"
          >
            ×
          </button>
          <figure
            className="relative max-h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.largeUrl.replace(/_w\./, "_b.")}
              alt={active.title}
              className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
            />
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-white/90">
              <span>{active.title}</span>
              <a
                href={active.pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--color-accent)] hover:underline"
              >
                Abrir no Flickr
              </a>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
