import { accueilBeforeAfterItems } from "@/content/site-data";
import { BeforeAfterSlider } from "./ui/BeforeAfterSlider";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";

export function AvantApresAccueil() {
  return (
    <section className="bg-[#171717] py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Avant / après"
          title="Ce que ça change concrètement"
          subtitle="Faites glisser chaque photo pour voir la différence."
        />

        <div className="mx-auto mt-14 grid max-w-6xl gap-8 sm:grid-cols-3">
          {accueilBeforeAfterItems.map((item, index) => {
            const formuleConfirmee = item.formule && !item.formule.startsWith("[");
            return (
              <FadeIn key={item.id} delay={index * 0.1}>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                  <BeforeAfterSlider
                    before={item.before}
                    after={item.after}
                    alt={item.label}
                    sizes="(min-width: 640px) 33vw, 100vw"
                  />
                  {formuleConfirmee ? (
                    <p className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wide text-sky-300">
                      {item.formule}
                    </p>
                  ) : null}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
