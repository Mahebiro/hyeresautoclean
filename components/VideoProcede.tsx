"use client";

import { withBasePath } from "@/lib/basePath";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";

export function VideoProcede() {
  return (
    <section className="bg-[#0f0f0f] py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="En vidéo"
          title="Le nettoyage en action"
          subtitle="Un aperçu du procédé utilisé lors de chaque intervention."
        />

        <FadeIn delay={0.1}>
          <div className="mx-auto mt-14 max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
            <video
              className="aspect-[9/16] w-full object-cover"
              src={withBasePath("/videos/procede-nettoyage.mp4")}
              poster={withBasePath("/videos/procede-nettoyage-poster.webp")}
              autoPlay
              muted
              loop
              playsInline
              controls
            />
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
