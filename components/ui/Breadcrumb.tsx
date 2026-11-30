import Link from "next/link";
import { Container } from "./Container";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/** Fil d'Ariane visuel. Les données structurées (BreadcrumbList) sont
 * générées séparément via lib/jsonld.ts, à partir des mêmes éléments. */
export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="border-b border-white/10 bg-[#0f0f0f] py-4">
      <Container>
        <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-400">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.label} className="flex items-center gap-2">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-neutral-600">
                    /
                  </span>
                ) : null}
                {item.href && !isLast ? (
                  <Link href={item.href} className="link-underline transition-colors hover:text-white">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-white" : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </nav>
  );
}
