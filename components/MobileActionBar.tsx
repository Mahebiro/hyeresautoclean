"use client";

import { useEffect, useState } from "react";
import { formulas } from "@/content/site-data";

/**
 * Barre d'action fixe, uniquement sur mobile (< 768 px) : « Réserver ».
 * Elle glisse depuis le bas une fois le hero dépassé, et se retire dès que
 * la section Réservation ou le pied de page est visible.
 */
export function MobileActionBar() {
  const prixMinimum = Math.min(...formulas.map((formule) => formule.priceFrom));
  const [pastHero, setPastHero] = useState(false);
  const [targetsVisible, setTargetsVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const targets = [document.getElementById("reservation"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => Boolean(el),
    );
    const visible = new Set<Element>();

    const heroObserver = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    if (hero) heroObserver.observe(hero);

    const targetObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setTargetsVisible(visible.size > 0);
    });
    targets.forEach((el) => targetObserver.observe(el));

    return () => {
      heroObserver.disconnect();
      targetObserver.disconnect();
    };
  }, []);

  const shown = pastHero && !targetsVisible;

  // Signale l'état de la barre à la page (le bouton WhatsApp remonte au-dessus).
  useEffect(() => {
    document.documentElement.dataset.actionBar = shown ? "shown" : "hidden";
  }, [shown]);

  return (
    <div
      className="mobile-action-bar fixed inset-x-0 bottom-0 z-40 border-t border-veniceblue/10 bg-merino/90 px-4 pt-3 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      data-shown={shown ? "true" : "false"}
      aria-hidden={!shown}
      inert={!shown}
    >
      <a
        href="#reservation"
        className="flex items-center justify-center rounded-full bg-rockblue py-3 text-sm font-semibold text-veniceblue shadow-premium"
      >
        Réserver à partir de {prixMinimum} €
      </a>
    </div>
  );
}
