import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { company } from "@/content/site-data";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false, follow: true },
  alternates: { canonical: "/mentions-legales" },
};

const breadcrumbItems = [{ label: "Accueil", href: "/" }, { label: "Mentions légales" }];

export default function MentionsLegalesPage() {
  return (
    <main className="bg-merino">
      <Breadcrumb items={breadcrumbItems} />
      <div className="py-20 sm:py-28">
        <Container className="max-w-3xl">
          <h1 className="font-display text-3xl font-bold text-veniceblue">Mentions légales</h1>
          <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800">
            Page à compléter : remplacez chaque champ entre crochets [ ] par vos informations
            réelles (nom, SIRET, adresse, hébergeur, conditions d&apos;annulation, modes de
            paiement).
          </p>

          <div className="mt-8 space-y-8 text-veniceblue/70">
            <section>
              <h2 className="font-display text-lg font-bold text-veniceblue">Éditeur du site</h2>
              <p className="mt-2 text-sm leading-relaxed">
                {company.name}
                <br />
                Nom : [NOM ET PRÉNOM]
                <br />
                Statut : micro-entrepreneur (entreprise individuelle)
                <br />
                SIRET : [SIRET]
                <br />
                Adresse : [ADRESSE]
                <br />
                Téléphone : {company.phone}
                <br />
                Email : {company.email}
                <br />
                TVA : [MENTION TVA — ex : TVA non applicable, art. 293 B du CGI]
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-veniceblue">Directeur de la publication</h2>
              <p className="mt-2 text-sm leading-relaxed">[NOM ET PRÉNOM]</p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-veniceblue">Hébergement</h2>
              <p className="mt-2 text-sm leading-relaxed">
                Ce site est hébergé par : [HÉBERGEUR — nom]
                <br />
                Adresse : [HÉBERGEUR — adresse]
                <br />
                Contact : [HÉBERGEUR — téléphone ou site web]
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-veniceblue">Modes de paiement acceptés</h2>
              <p className="mt-2 text-sm leading-relaxed">[MODES DE PAIEMENT ACCEPTÉS]</p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-veniceblue">Conditions d&apos;annulation</h2>
              <p className="mt-2 text-sm leading-relaxed">[CONDITIONS D&apos;ANNULATION]</p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-veniceblue">Propriété intellectuelle</h2>
              <p className="mt-2 text-sm leading-relaxed">
                L&apos;ensemble des contenus présents sur ce site (textes, images, logo) est la
                propriété de {company.name}, sauf mention contraire.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-veniceblue">Données personnelles</h2>
              <p className="mt-2 text-sm leading-relaxed">
                Les informations transmises via le formulaire de réservation sont utilisées
                uniquement pour traiter votre demande et vous recontacter. Elles ne sont ni
                revendues, ni transmises à des tiers. Pour toute question ou demande de suppression
                de vos données, contactez : {company.email}.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-veniceblue">Cookies</h2>
              <p className="mt-2 text-sm leading-relaxed">
                Ce site utilise uniquement un cookie technique destiné à mémoriser votre choix
                (acceptation ou refus) concernant le bandeau de consentement affiché lors de votre
                première visite. Aucun cookie de suivi publicitaire ou d&apos;analyse d&apos;audience
                n&apos;est utilisé actuellement. Si cela venait à changer, cette page serait mise à
                jour en conséquence.
              </p>
            </section>
          </div>
        </Container>
      </div>
    </main>
  );
}
