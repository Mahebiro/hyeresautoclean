import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center bg-merino py-20">
      <Container className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-veniceblue/70">Erreur 404</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-veniceblue sm:text-4xl">
          Cette page n&apos;existe pas (ou plus)
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-veniceblue/70">
          Le lien que vous avez suivi est peut-être incorrect, ou la page a été déplacée. Voici
          quelques pages utiles pour continuer votre visite.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Retour à l&apos;accueil
          </Button>
          <Button href="/#formules" variant="secondary" size="lg">
            Voir les formules
          </Button>
          <Button href="/blog" variant="secondary" size="lg">
            Lire le blog
          </Button>
        </div>
      </Container>
    </main>
  );
}
