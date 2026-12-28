import { avis, lienAvisGoogle, noteGoogleConfirmee, type Avis as AvisType } from "@/data/avis";
import { FadeIn } from "./ui/FadeIn";
import { Container } from "./ui/Container";
import { SplitHeading } from "./motion/SplitHeading";
import { Stars } from "./ui/Stars";

// Tant que le lien de la fiche Google n'est pas renseigné dans data/avis.ts,
// le bouton lance une recherche Google Maps sur le nom de l'entreprise.
const RECHERCHE_GOOGLE = "https://www.google.com/maps/search/?api=1&query=Hy%C3%A8res%20Auto%20Clean";

/**
 * Avis clients : note (si confirmée) + nombre total d'avis Google, puis les
 * avis eux-mêmes — carrousel à glisser manuellement sur mobile (sans
 * défilement automatique), grille de 3 colonnes sur ordinateur. Les 12 avis
 * sont dans le HTML (texte signalé comme "coupé" exclu de l'affichage tant
 * qu'il n'est pas complété, pour ne jamais montrer un avis tronqué ou un
 * placeholder visible en ligne). Les avis se modifient dans data/avis.ts.
 */
export function Avis() {
  const avisAffichables = avis.filter((item) => !item.texte.startsWith("["));

  return (
    <section id="avis" className="bg-[#1f1f1f] py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <FadeIn>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-300">Avis clients</p>
            </FadeIn>
            <SplitHeading className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ils m&apos;ont confié leur voiture
            </SplitHeading>
          </div>

          <FadeIn delay={0.15}>
            <div className="flex items-center gap-5">
              {noteGoogleConfirmee !== null ? (
                <>
                  <p className="font-display text-7xl font-bold leading-none tracking-tight text-white sm:text-8xl">
                    {noteGoogleConfirmee.toLocaleString("fr-FR")}
                  </p>
                  <div>
                    <Stars rating={noteGoogleConfirmee} size={22} className="text-white" />
                    <p className="mt-2 text-sm text-neutral-300">{avis.length} avis Google</p>
                  </div>
                </>
              ) : (
                <p className="text-sm text-neutral-300">{avis.length} avis Google</p>
              )}
            </div>
          </FadeIn>
        </div>
      </Container>

      {/* Mobile : glissé manuel (overflow-x + snap), aucun défilement
          automatique. Ordinateur : grille de 3 colonnes. */}
      <Container className="mt-14 sm:mt-16">
        <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:hidden">
          {avisAffichables.map((item) => (
            <div key={item.id} className="w-[85%] shrink-0 snap-start">
              <CarteAvis avis={item} />
            </div>
          ))}
        </div>

        <div className="hidden gap-8 sm:grid sm:grid-cols-3">
          {avisAffichables.map((item) => (
            <CarteAvis key={item.id} avis={item} />
          ))}
        </div>
      </Container>

      <Container>
        <FadeIn>
          <div className="mt-12 flex justify-center">
            <a
              href={/^https?:\/\//.test(lienAvisGoogle) ? lienAvisGoogle : RECHERCHE_GOOGLE}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-neutral-100 transition-colors hover:text-white"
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

function CarteAvis({ avis: item }: { avis: AvisType }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-9">
      {item.note ? (
        <div className="flex items-center justify-between gap-3">
          <Stars rating={item.note} size={16} className="text-white" />
        </div>
      ) : null}
      <blockquote className="mt-5 flex-1 font-display text-[17px] leading-snug text-white sm:text-lg">
        <span aria-hidden="true" className="mr-1 text-sky-300">
          «
        </span>
        {item.texte}
        <span aria-hidden="true" className="ml-1 text-sky-300">
          »
        </span>
      </blockquote>
      <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
        <div>
          <p className="font-semibold text-white">{item.prenom}</p>
          <p className="mt-0.5 text-sm text-neutral-300">{item.date}</p>
        </div>
        <p className="shrink-0 text-xs text-neutral-400">Avis {item.source}</p>
      </figcaption>
    </figure>
  );
}
