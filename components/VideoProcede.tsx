"use client";

import { withBasePath } from "@/lib/basePath";
import { Container } from "./ui/Container";
import { DropletsBackground } from "./ui/DropletsBackground";
import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";

export function VideoProcede() {
  return (
    <section className="relative overflow-hidden bg-merino py-20 sm:py-28">
      <DropletsBackground />
      <Container className="relative">
        <SectionHeading
          eyebrow="En vidéo"
          title="Le nettoyage en action"
          subtitle="Un aperçu du procédé utilisé lors de chaque intervention."
        />

        <FadeIn delay={0.1}>
          <div className="mx-auto mt-14 max-w-sm overflow-hidden rounded-2xl border border-veniceblue/10 bg-white">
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
