import type { PostFaqItem } from "@/lib/blog";

/**
 * FAQ d'article : <details>/<summary> natifs (repliable sans JavaScript,
 * contenu toujours présent dans le HTML pour les moteurs de recherche et les IA).
 */
export function FaqBlock({ items }: { items: PostFaqItem[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-veniceblue">Questions fréquentes</h2>
      <div className="mt-6 divide-y divide-veniceblue/10 rounded-2xl border border-veniceblue/15 bg-white">
        {items.map((item) => (
          <details key={item.question} className="group p-5">
            <summary className="cursor-pointer list-none font-semibold text-veniceblue marker:content-none">
              <span className="flex items-center justify-between gap-4">
                {item.question}
                <span aria-hidden="true" className="shrink-0 text-veniceblue/50 group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-veniceblue/70">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
