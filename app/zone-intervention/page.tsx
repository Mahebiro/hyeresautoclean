import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company, serviceCities } from "@/content/site-data";
import { villes } from "@/content/villes";
import { breadcrumbJsonLd } from "@/lib/jsonld";

const title = "Zone d'intervention : nettoyage intérieur auto à domicile dans le Var | Hyères Auto Clean";
const description =
  "Nettoyage intérieur automobile à domicile à Hyères, Toulon et dans les communes alentour du Var. Déplacement gratuit, 7j/7.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/zone-intervention" },
  openGraph: { title, description, url: "/zone-intervention", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const breadcrumbItems = [{ label: "Accueil", href: "/" }, { label: "Zone d'intervention" }];

export default function ZoneInterventionPage() {
  const breadcrumb = breadcrumbJsonLd(breadcrumbItems);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <main>
        <Breadcrumb items={breadcrumbItems} />

        <section className="bg-[#0f0f0f] py-16 sm:py-20">
          <Container className="max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-300">
              Zone d&apos;intervention
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Zone d&apos;intervention : nettoyage intérieur auto à domicile dans le Var
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-neutral-300">
              J&apos;interviens à domicile pour nettoyer l&apos;intérieur de votre véhicule à{" "}
              {serviceCities.join(", ")}, ainsi que dans les communes alentour du Var. {company.travelFees}
              , tous les jours de 7h à 19h.
            </p>
          </Container>
        </section>

        <section className="bg-[#0f0f0f] pb-16 sm:pb-20">
          <Container className="max-w-3xl">
            <h2 className="font-display text-xl font-bold text-white">Les communes desservies</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {serviceCities.map((cityName) => {
                const ville = villes.find((v) => v.nom === cityName);
                const href = ville ? `/nettoyage-voiture-${ville.slug}` : cityName === "Hyères" ? "/" : undefined;
                return (
                  <li
                    key={cityName}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4"
                  >
                    <span className="font-semibold text-white">{cityName}</span>
                    {href ? (
                      <Link href={href} className="link-underline text-sm text-sky-300 hover:text-sky-200">
                        Voir la page →
                      </Link>
                    ) : (
                      <span className="text-sm text-neutral-400">Déplacement gratuit</span>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 flex justify-center">
              <Button href="/#reservation" variant="purple" size="lg">
                Réserver un nettoyage
              </Button>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
