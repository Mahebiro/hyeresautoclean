import Image from "next/image";
import { prestationsPhotos } from "@/content/site-data";
import { withBasePath } from "@/lib/basePath";
import { Container } from "./ui/Container";
import { DropletsBackground } from "./ui/DropletsBackground";
import { FadeIn } from "./ui/FadeIn";
import { ReservationCta } from "./ui/ReservationCta";
import { SectionHeading } from "./ui/SectionHeading";

export function Galerie() {
  return (
    <section id="galerie" className="relative overflow-hidden bg-merino py-20 sm:py-28">
      <DropletsBackground />
      <Container className="relative">
        <SectionHeading
          eyebrow="Réalisations"
          title="Mes prestations"
          subtitle="Un aperçu de véhicules nettoyés lors de mes interventions."
        />

        <div className="mx-auto mt-14 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {prestationsPhotos.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.1}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-veniceblue/10 bg-white">
                <Image
                  src={withBasePath(item.src)}
                  alt={item.label}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          ))}
        </div>

        <ReservationCta text="Envie d'un intérieur propre, sans vous déplacer ?" />
      </Container>
    </section>
  );
}
