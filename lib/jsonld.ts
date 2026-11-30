import { company } from "@/content/site-data";
import type { BreadcrumbItem } from "@/components/ui/Breadcrumb";

/** BreadcrumbList à partir des mêmes éléments que le fil d'Ariane affiché. */
export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${company.website}${item.href}` } : {}),
    })),
  };
}

/** Service local (page ville) : un service rendu par l'entreprise dans une commune donnée. */
export function serviceJsonLd({ villeNom, url, description }: { villeNom: string; url: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Nettoyage intérieur automobile à domicile",
    name: `Nettoyage intérieur de voiture à domicile à ${villeNom}`,
    description,
    areaServed: { "@type": "City", name: villeNom },
    provider: {
      "@type": "AutoWash",
      name: company.name,
      telephone: company.phone,
      url: company.website,
    },
    url,
  };
}
