import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/lib/blog";
import { categorySlugFromLabel } from "@/content/blog-categories";
import { withBasePath } from "@/lib/basePath";
import { formatFrenchDate } from "@/lib/formatDate";

export function BlogPostCard({ post }: { post: PostSummary }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-veniceblue/10 bg-white">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] w-full">
        <Image
          src={withBasePath(post.cover)}
          alt={post.coverAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <Link
          href={`/blog/categorie/${categorySlugFromLabel(post.category)}`}
          className="text-xs font-semibold uppercase tracking-widest text-veniceblue/70 hover:text-veniceblue"
        >
          {post.category}
        </Link>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-veniceblue">
          <Link href={`/blog/${post.slug}`} className="link-underline">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-veniceblue/70">{post.description}</p>
        <p className="mt-4 text-xs text-veniceblue/50">
          {formatFrenchDate(post.date)} · {post.readingTime} min de lecture
        </p>
      </div>
    </article>
  );
}
