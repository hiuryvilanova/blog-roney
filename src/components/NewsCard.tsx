import Link from "next/link";
import { formatPostDate, type Post } from "@/lib/posts";
import { PostImage } from "./PostImage";

interface NewsCardProps {
  post: Post;
  priority?: boolean;
}

export function NewsCard({ post, priority = false }: NewsCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm transition hover:shadow-md">
      <Link
        href={`/noticias/${post.slug}`}
        className="relative block aspect-video overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
      >
        <PostImage
          slug={post.slug}
          title={post.title}
          imageUrl={post.imageUrl}
          priority={priority}
          sizes="(max-width: 480px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
          <span className="rounded-full bg-[var(--color-primary)]/10 px-2.5 py-0.5 font-medium text-[var(--color-primary)]">
            {post.categoryLabel}
          </span>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </div>
        <h2 className="mt-3 line-clamp-2 text-lg font-semibold leading-snug text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]">
          <Link href={`/noticias/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
          {post.excerpt}
        </p>
        <Link
          href={`/noticias/${post.slug}`}
          className="mt-4 inline-flex items-center text-sm font-semibold text-[var(--color-primary)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          aria-label={`Leia mais: ${post.title}`}
        >
          Leia mais
          <span aria-hidden="true" className="ml-1">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
