import { avis, lienAvisGoogle, noteGoogleConfirmee } from "@/data/avis";
import { AvisCarrousel } from "./AvisCarrousel";
import { FadeIn } from "./ui/FadeIn";
import { Container } from "./ui/Container";
import { DropletsBackground } from "./ui/DropletsBackground";
import { SplitHeading } from "./motion/SplitHeading";
import { Stars } from "./ui/Stars";

// Tant que le lien de la fiche Google n'est pas renseigné dans data/avis.ts,
// le bouton lance une recherche Google Maps sur le nom de l'entreprise.
const RECHERCHE_GOOGLE = "https://www.google.com/maps/search/?api=1&query=Hy%C3%A8res%20Auto%20Clean";

/**
 * Avis clients : note (si confirmée) + nombre total d'avis Google, puis les
 * avis eux-mêmes sur une seule ligne, en défilement continu et qu'on peut
 * aussi glisser à tout moment (voir AvisCarrousel). Les 12 avis sont dans
 * le HTML (texte signalé comme "coupé" exclu de l'affichage tant qu'il
 * n'est pas complété, pour ne jamais montrer un avis tronqué ou un
 * placeholder visible en ligne). Les avis se modifient dans data/avis.ts.
 */
export function Avis() {
  const avisAffichables = avis.filter((item) => !item.texte.startsWith("["));

  return (
    <section id="avis" className="relative overflow-hidden bg-merino py-20 sm:py-28">
      <DropletsBackground />
      <Container className="relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <FadeIn>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-veniceblue/70">Avis clients</p>
            </FadeIn>
            <SplitHeading className="font-display text-3xl font-bold tracking-tight text-veniceblue sm:text-4xl">
              Ils m&apos;ont confié leur voiture
            </SplitHeading>
          </div>

          <FadeIn delay={0.15}>
            <div className="flex items-center gap-5">
              {noteGoogleConfirmee !== null ? (
                <>
                  <p className="font-display text-7xl font-bold leading-none tracking-tight text-veniceblue sm:text-8xl">
                    {noteGoogleConfirmee.toLocaleString("fr-FR")}
                  </p>
                  <div>
                    <Stars rating={noteGoogleConfirmee} size={22} className="text-veniceblue" />
                    <p className="mt-2 text-sm text-veniceblue/70">{avis.length} avis Google</p>
                  </div>
                </>
              ) : (
                <p className="text-sm text-veniceblue/70">{avis.length} avis Google</p>
              )}
            </div>
          </FadeIn>
        </div>
      </Container>

      <div className="relative mt-14 sm:mt-16">
        <AvisCarrousel items={avisAffichables} />
      </div>

      <Container className="relative">
        <FadeIn>
          <div className="mt-12 flex justify-center">
            <a
              href={/^https?:\/\//.test(lienAvisGoogle) ? lienAvisGoogle : RECHERCHE_GOOGLE}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-veniceblue/80 transition-colors hover:text-veniceblue"
            >
              Voir tous les avis sur Google
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
