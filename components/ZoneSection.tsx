import Link from "next/link";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";
import { company, serviceCities } from "@/content/site-data";
import { villes } from "@/content/villes";

/** Section d'accueil #zone : aperçu de la zone desservie, détail complet sur /zone-intervention. */
export function ZoneSection() {
  return (
    <section id="zone" className="bg-merino py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Zone d'intervention"
          title="Où j'interviens"
          subtitle={`${company.travelFees}, tous les jours de 7h à 19h.`}
        />

        <FadeIn delay={0.1}>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {serviceCities.map((cityName) => {
              const ville = villes.find((v) => v.nom === cityName);
              const href = ville ? `/nettoyage-voiture-${ville.slug}` : cityName === "Hyères" ? "/" : undefined;
              return (
                <li key={cityName}>
                  {href ? (
                    <Link
                      href={href}
                      className="rounded-full border border-veniceblue/20 px-4 py-2 text-sm font-semibold text-veniceblue transition-colors hover:border-veniceblue/50 hover:bg-white"
                    >
                      {cityName}
                    </Link>
                  ) : (
                    <span className="inline-block rounded-full border border-veniceblue/10 px-4 py-2 text-sm text-veniceblue/60">
                      {cityName}
                    </span>
                  )}
                </li>
              );
            })}
            <li aria-hidden="true">
              <span className="inline-flex items-center rounded-full border border-veniceblue/10 px-4 py-2 text-sm tracking-widest text-veniceblue/40">
                •••
              </span>
            </li>
          </ul>
          <p className="mt-3 text-center text-sm text-veniceblue/50">
            Et bien d&apos;autres communes alentour, n&apos;hésitez pas à me contacter.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-10 flex justify-center">
            <Button href="/zone-intervention" variant="secondary" size="md">
              Voir toute la zone d&apos;intervention
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
