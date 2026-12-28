import { company } from "@/content/site-data";
import { SplitLetters } from "./motion/SplitLetters";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";

/**
 * Haut de page : le nom en grand (révélé lettre par lettre dès l'arrivée sur
 * le site), la phrase d'accroche et les deux boutons, centrés.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#0f0f0f] to-[#2a2a2a]"
      style={{ marginTop: "calc(-1 * var(--header-h))" }}
    >
      {/* Halo discret derrière le titre. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[min(900px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300/[0.07] blur-3xl"
      />

      <Container className="relative flex flex-col items-center justify-center pb-20 pt-[calc(var(--header-h)+3rem)] text-center sm:pb-28 sm:pt-[calc(var(--header-h)+4rem)]">
        {/* Nom de la marque : visible et bien en vue, mais ce n'est pas le
            titre H1 de la page (un seul H1, voir juste en dessous). */}
        <SplitLetters
          as="p"
          className="font-display text-[2.6rem] font-semibold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
        >
          {company.name}
        </SplitLetters>

        <h1 className="mt-4 max-w-2xl font-display text-xl font-semibold text-neutral-100 sm:text-3xl">
          Nettoyage intérieur de voiture à domicile dans le Var
        </h1>

        <p className="mt-6 max-w-xl text-lg text-neutral-100 sm:text-2xl">{company.slogan}</p>

        <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Button href="#reservation" variant="purple" size="lg">
            Réserver
          </Button>
          <Button href="#formules" variant="secondary" size="lg">
            Voir les formules
          </Button>
        </div>
      </Container>
    </section>
  );
}
