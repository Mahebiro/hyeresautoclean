import type { PostFaqItem } from "@/lib/blog";

/**
 * FAQ d'article : <details>/<summary> natifs (repliable sans JavaScript,
 * contenu toujours présent dans le HTML pour les moteurs de recherche et les IA).
 */
export function FaqBlock({ items }: { items: PostFaqItem[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-white">Questions fréquentes</h2>
      <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10">
        {items.map((item) => (
          <details key={item.question} className="group p-5">
            <summary className="cursor-pointer list-none font-semibold text-white marker:content-none">
              <span className="flex items-center justify-between gap-4">
                {item.question}
                <span aria-hidden="true" className="shrink-0 text-neutral-400 group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
