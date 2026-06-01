export const flickrConfig = {
  username: "roneynemerdf",
  profileUrl: "https://www.flickr.com/photos/roneynemerdf/",
  /** NSID do perfil @roneynemerdf */
  userId: process.env.FLICKR_USER_ID ?? "196189988@N05",
  perPage: 48,
} as const;

export interface FlickrGalleryPhoto {
  id: string;
  title: string;
  pageUrl: string;
  thumbnailUrl: string;
  largeUrl: string;
  dateTaken?: string;
}

interface FlickrFeedItem {
  title: string;
  link: string;
  media?: { m?: string };
  date_taken?: string;
}

interface FlickrFeedResponse {
  items?: FlickrFeedItem[];
}

function flickrPhotoIdFromLink(link: string): string {
  const match = link.match(/\/(\d+)\/?$/);
  return match?.[1] ?? link;
}

/** URL maior para exibição no grid (substitui sufixo _m por _w) */
export function flickrLargeImageUrl(mediumUrl: string): string {
  return mediumUrl.replace(/_m\.(jpg|gif|png)$/i, "_w.$1");
}

export async function fetchFlickrGalleryPhotos(
  limit = flickrConfig.perPage
): Promise<FlickrGalleryPhoto[]> {
  const params = new URLSearchParams({
    format: "json",
    nojsoncallback: "1",
    id: flickrConfig.userId,
    per_page: String(Math.min(limit, 100)),
  });

  const res = await fetch(
    `https://www.flickr.com/services/feeds/photos_public.gne?${params}`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    console.error("Flickr feed:", res.status);
    return [];
  }

  const data = (await res.json()) as FlickrFeedResponse;
  const items = data.items ?? [];

  const photos: FlickrGalleryPhoto[] = [];

  for (const item of items) {
    const thumb = item.media?.m;
    if (!thumb) continue;

    photos.push({
      id: flickrPhotoIdFromLink(item.link),
      title: item.title?.trim() || "Foto",
      pageUrl: item.link,
      thumbnailUrl: thumb,
      largeUrl: flickrLargeImageUrl(thumb),
      dateTaken: item.date_taken,
    });
  }

  return photos;
}
