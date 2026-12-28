import Link from "next/link";
import { FAQ } from "./FAQ";
import { Formules } from "./Formules";
import { Galerie } from "./Galerie";
import { Avis } from "./Avis";
import { Reservation } from "./Reservation";
import { Breadcrumb } from "./ui/Breadcrumb";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";
import type { Ville } from "@/content/villes";
import { villeBreadcrumbItems, villes } from "@/content/villes";

export interface ArticleLink {
  title: string;
  href: string;
}

/**
 * Gabarit partagé par toutes les pages ville (/nettoyage-voiture-[slug]) :
 * seul le texte (content/villes.ts) change d'une ville à l'autre, le reste
 * du gabarit et les sections réutilisées (formules, galerie, avis,
 * réservation, FAQ) sont communs.
 */
export function VillePage({ ville, articlesLies = [] }: { ville: Ville; articlesLies?: ArticleLink[] }) {
  const autresVilles = villes.filter((v) => v.slug !== ville.slug);

  return (
    <main>
      <Breadcrumb items={villeBreadcrumbItems(ville)} />

      <section className="bg-merino py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <FadeIn>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-veniceblue/70">
              Nettoyage intérieur à domicile
            </p>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h1 className="font-display text-3xl font-bold tracking-tight text-veniceblue sm:text-4xl">{ville.h1}</h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-veniceblue/70">{ville.intro}</p>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-merino pb-16 sm:pb-20">
        <Container className="max-w-3xl">
          <div className="space-y-5 text-veniceblue/70">
            {ville.paragraphes.map((paragraphe) => (
              <p key={paragraphe.slice(0, 40)} className="leading-relaxed">
                {paragraphe}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <Formules />
      <Galerie />
      <Avis />
      <Reservation />
      <FAQ />

      <section className="bg-merino py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="font-display text-xl font-bold text-veniceblue">Voir aussi</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            <li>
              <Link href="/" className="link-underline text-veniceblue/70 hover:text-veniceblue">
                Retour à l&apos;accueil
              </Link>
            </li>
            <li>
              <Link href="/#formules" className="link-underline text-veniceblue/70 hover:text-veniceblue">
                Voir les formules
              </Link>
            </li>
            <li>
              <Link href="/zone-intervention" className="link-underline text-veniceblue/70 hover:text-veniceblue">
                Toute la zone d&apos;intervention
              </Link>
            </li>
            {autresVilles.map((v) => (
              <li key={v.slug}>
                <Link
                  href={`/nettoyage-voiture-${v.slug}`}
                  className="link-underline text-veniceblue/70 hover:text-veniceblue"
                >
                  Nettoyage intérieur à domicile à {v.nom}
                </Link>
              </li>
            ))}
            {articlesLies.map((article) => (
              <li key={article.href}>
                <Link href={article.href} className="link-underline text-veniceblue/70 hover:text-veniceblue">
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
