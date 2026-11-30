import Link from "next/link";
import { BLOG_CATEGORIES } from "@/content/blog-categories";

export function CategoryFilter({ activeSlug }: { activeSlug?: string }) {
  return (
    <nav aria-label="Filtrer par catégorie" className="flex flex-wrap justify-center gap-2.5">
      <Link
        href="/blog"
        className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
          !activeSlug ? "bg-white text-neutral-900" : "border border-white/15 text-neutral-200 hover:border-white/40"
        }`}
      >
        Tous les articles
      </Link>
      {BLOG_CATEGORIES.map((cat) => (
        <Link
          key={cat.slug}
          href={`/blog/categorie/${cat.slug}`}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            activeSlug === cat.slug
              ? "bg-white text-neutral-900"
              : "border border-white/15 text-neutral-200 hover:border-white/40"
          }`}
        >
          {cat.label}
        </Link>
      ))}
    </nav>
  );
}
