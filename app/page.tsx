import { Suspense } from "react";
import { AvantApresAccueil } from "@/components/AvantApresAccueil";
import { Avis } from "@/components/Avis";
import { CommentCaMarche } from "@/components/CommentCaMarche";
import { Contact } from "@/components/Contact";
import { DerniersArticles } from "@/components/DerniersArticles";
import { FAQ } from "@/components/FAQ";
import { Formules } from "@/components/Formules";
import { Galerie } from "@/components/Galerie";
import { Hero } from "@/components/Hero";
import { MobileActionBar } from "@/components/MobileActionBar";
import { PourquoiNous } from "@/components/PourquoiNous";
import { PresentationCourte } from "@/components/PresentationCourte";
import { Reservation } from "@/components/Reservation";
import { Storytelling } from "@/components/Storytelling";
import { VideoProcede } from "@/components/VideoProcede";
import { ZoneSection } from "@/components/ZoneSection";

// Chaque section est une frontière <Suspense> : React hydrate la page en
// plusieurs petites tâches au lieu d'une seule longue (page plus réactive
// sur mobile), sans aucun changement visible.
//
// Ordre des sections : Hero → Avant/après (accueil) → Formules → Vidéo du
// procédé → Réalisations (avant/après) → Avis → Comment ça marche →
// Réservation → Pourquoi nous → Mon histoire → Zone d'intervention →
// Derniers articles du blog → FAQ → Contact.
export default function Home() {
  return (
    <main>
      <Suspense>
        <Hero />
      </Suspense>
      <Suspense>
        <PresentationCourte />
      </Suspense>
      <Suspense>
        <AvantApresAccueil />
      </Suspense>
      <Suspense>
        <Formules />
      </Suspense>
      <Suspense>
        <VideoProcede />
      </Suspense>
      <Suspense>
        <Galerie />
      </Suspense>
      <Suspense>
        <Avis />
      </Suspense>
      <Suspense>
        <CommentCaMarche />
      </Suspense>
      <Suspense>
        <Reservation />
      </Suspense>
      <Suspense>
        <PourquoiNous />
      </Suspense>
      <Suspense>
        <Storytelling />
      </Suspense>
      <Suspense>
        <ZoneSection />
      </Suspense>
      <Suspense>
        <DerniersArticles />
      </Suspense>
      <Suspense>
        <FAQ />
      </Suspense>
      <Suspense>
        <Contact />
      </Suspense>
      <Suspense>
        <MobileActionBar />
      </Suspense>
    </main>
  );
}
