import type { TocItem } from "@/lib/blog";

export function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="Sommaire de l'article" className="rounded-2xl border border-veniceblue/15 bg-white p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-veniceblue/70">Sommaire</p>
      <ol className="mt-4 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="link-underline text-veniceblue/80 hover:text-veniceblue">
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
