import Link from "next/link";
import { BLOG_CATEGORIES } from "@/content/blog-categories";

export function CategoryFilter({ activeSlug }: { activeSlug?: string }) {
  return (
    <nav aria-label="Filtrer par catégorie" className="flex flex-wrap justify-center gap-2.5">
      <Link
        href="/blog"
        className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
          !activeSlug ? "bg-rockblue text-veniceblue" : "border border-veniceblue/20 text-veniceblue/80 hover:border-veniceblue/50"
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
              ? "bg-rockblue text-veniceblue"
              : "border border-veniceblue/20 text-veniceblue/80 hover:border-veniceblue/50"
          }`}
        >
          {cat.label}
        </Link>
      ))}
    </nav>
  );
}
