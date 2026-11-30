import type { Metadata } from "next";
import { VillePage } from "@/components/VillePage";
import { company } from "@/content/site-data";
import { getVilleBySlug, villeBreadcrumbItems, villeMetadata } from "@/content/villes";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";

const ville = getVilleBySlug("la-londe-les-maures")!;

export const metadata: Metadata = villeMetadata(ville);

export default function Page() {
  const breadcrumb = breadcrumbJsonLd(villeBreadcrumbItems(ville));
  const service = serviceJsonLd({
    villeNom: ville.nom,
    url: `${company.website}/nettoyage-voiture-${ville.slug}`,
    description: ville.metaDescription,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <VillePage ville={ville} />
    </>
  );
}
