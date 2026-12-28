import Link from "next/link";
import { whatsappHref } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/Button";

export function ArticleCtaBox() {
  return (
    <div className="rounded-3xl border border-veniceblue/15 bg-white p-8 text-center">
      <p className="font-display text-xl font-bold text-veniceblue">
        Besoin d&apos;un coup de main pour votre intérieur ?
      </p>
      <p className="mt-2 text-sm text-veniceblue/70">
        Je nettoie l&apos;intérieur de votre véhicule à domicile, à Hyères, Toulon et alentours.
        Déplacement gratuit, 7j/7 de 7h à 19h.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/#formules" size="lg">
          Voir les formules
        </Button>
        <Link
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-sm font-semibold text-veniceblue/80 hover:text-veniceblue"
        >
          Ou envoyez une photo sur WhatsApp →
        </Link>
      </div>
    </div>
  );
}
