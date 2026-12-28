"use client";

import { useRef, type ElementType } from "react";
import SplitType from "split-type";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "./gsap";

/**
 * Titre qui apparaît lettre par lettre dès l'arrivée sur la page (pas au
 * scroll : l'élément est toujours visible au chargement), sur une durée
 * totale d'une seconde quel que soit le nombre de lettres. Une fois
 * l'animation jouée, le découpage est retiré (le texte redevient normal).
 */
export function SplitLetters({
  as: Tag = "p",
  className = "",
  children,
}: {
  as?: ElementType;
  className?: string;
  children: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }

    const split = new SplitType(el, { types: "chars", charClass: "split-char" });
    const chars = split.chars ?? [];
    gsap.set(el, { autoAlpha: 1 });
    gsap.set(chars, { autoAlpha: 0, yPercent: 60 });

    // Durée totale fixe d'une seconde : chaque lettre dure 0,4 s, et
    // l'écart entre lettres se répartit sur la seconde restante pour que
    // la dernière lettre termine pile à 1 s, peu importe leur nombre.
    const dureeLettre = 0.4;
    const ecart = chars.length > 1 ? (1 - dureeLettre) / (chars.length - 1) : 0;

    const tween = gsap.to(chars, {
      autoAlpha: 1,
      yPercent: 0,
      duration: dureeLettre,
      stagger: ecart,
      ease: "power2.out",
      onComplete: () => split.revert(),
    });

    return () => {
      tween.kill();
      split.revert();
    };
  }, [children]);

  return (
    <Tag ref={ref} data-split-letters="" className={className}>
      {children}
    </Tag>
  );
}
