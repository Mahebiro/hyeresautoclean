"use client";

import { useEffect, useRef } from "react";
import type { Avis as AvisType } from "@/data/avis";
import { gsap, prefersReducedMotion } from "./motion/gsap";
import { Stars } from "./ui/Stars";

/**
 * Une seule ligne d'avis qui défile en continu (comme avant), mais qu'on
 * peut aussi attraper et glisser à la souris ou au doigt à tout moment, ou
 * avancer avis par avis avec les flèches : le défilement automatique se met
 * en pause pendant ce temps, puis reprend depuis la position relâchée. Le
 * HTML ne contient chaque avis qu'une fois (les copies nécessaires à la
 * boucle infinie sont ajoutées par le script).
 */
export function AvisCarrousel({ items }: { items: AvisType[] }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    const prevBtn = prevBtnRef.current;
    const nextBtn = nextBtnRef.current;
    if (!wrapper || !track || items.length === 0) return;

    if (prefersReducedMotion()) {
      // Pas de défilement continu ni de glissé par transform : la ligne
      // reste un conteneur à défilement natif, les flèches avancent d'un
      // cran avec un scroll natif fluide.
      const pas = () => wrapper.clientWidth * 0.85;
      const onPrevClick = () => wrapper.scrollBy({ left: -pas(), behavior: "smooth" });
      const onNextClick = () => wrapper.scrollBy({ left: pas(), behavior: "smooth" });
      prevBtn?.addEventListener("click", onPrevClick);
      nextBtn?.addEventListener("click", onNextClick);
      return () => {
        prevBtn?.removeEventListener("click", onPrevClick);
        nextBtn?.removeEventListener("click", onNextClick);
      };
    }

    // Jusqu'ici, la ligne est un simple conteneur à défilement natif
    // (overflow-x-auto) : on ne passe au défilement continu + glissé par
    // transform qu'à partir d'ici, une fois les copies nécessaires à la
    // boucle en place.
    wrapper.classList.remove("overflow-x-auto");
    wrapper.classList.add("avis-rangee");

    const originals = Array.from(track.children);
    const clones: Element[] = [];
    const addClone = (node: Element) => {
      const clone = node.cloneNode(true) as Element;
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
      clones.push(clone);
    };
    // Assez de répétitions pour couvrir la largeur de l'écran, puis la
    // piste entière est doublée une fois de plus (boucle sans raccord).
    const repetitions = Math.max(1, Math.ceil(window.innerWidth / Math.max(1, track.scrollWidth)));
    for (let r = 1; r < repetitions; r++) originals.forEach(addClone);
    Array.from(track.children).forEach(addClone);

    const largeur = track.scrollWidth / 2;
    const dureeBase = largeur / 38;
    let loop: gsap.core.Tween;

    const demarrer = (depart: number) => {
      loop = gsap.fromTo(
        track,
        { xPercent: depart },
        { xPercent: depart - 50, duration: dureeBase, ease: "none", repeat: -1 },
      );
    };
    demarrer(0);

    // --- Glissé manuel (souris ou doigt), à tout moment -------------------
    let dragging = false;
    let startX = 0;
    let startXPercent = 0;

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      startX = event.clientX;
      startXPercent = Number(gsap.getProperty(track, "xPercent"));
      loop.pause();
      track.setPointerCapture(event.pointerId);
      track.style.cursor = "grabbing";
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const deltaPx = event.clientX - startX;
      let xPercent = startXPercent + (deltaPx / largeur) * 50;
      // Ramène la valeur dans [-50, 0] : au-delà, le contenu dupliqué rend
      // le repli invisible (même avis affiché au même endroit).
      while (xPercent < -50) xPercent += 50;
      while (xPercent > 0) xPercent -= 50;
      gsap.set(track, { xPercent });
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      track.style.cursor = "grab";
      track.releasePointerCapture(event.pointerId);
      loop.kill();
      demarrer(Number(gsap.getProperty(track, "xPercent")));
    };

    track.style.cursor = "grab";
    track.style.touchAction = "pan-y";
    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", onPointerUp);
    track.addEventListener("pointercancel", onPointerUp);

    // Petite pause au survol (souris) : pratique pour lire sans glisser.
    const slow = () => !dragging && gsap.to(loop, { timeScale: 0.15, duration: 0.8, ease: "power3.out", overwrite: true });
    const resume = () => !dragging && gsap.to(loop, { timeScale: 1, duration: 1.2, ease: "power3.out", overwrite: true });
    track.addEventListener("pointerenter", slow);
    track.addEventListener("pointerleave", resume);

    // --- Flèches : avance d'un avis exactement, dans un sens ou l'autre ----
    const pasPourcent = 50 / items.length;
    let stepTween: gsap.core.Tween | undefined;

    const allerVers = (delta: number) => {
      dragging = false;
      loop.pause();
      stepTween?.kill();
      const actuel = Number(gsap.getProperty(track, "xPercent"));
      let cible = actuel + delta;
      while (cible < -50) cible += 50;
      while (cible > 0) cible -= 50;
      stepTween = gsap.to(track, {
        xPercent: cible,
        duration: 0.5,
        ease: "power2.out",
        onComplete: () => {
          loop.kill();
          demarrer(cible);
        },
      });
    };
    const onPrevClick = () => allerVers(pasPourcent);
    const onNextClick = () => allerVers(-pasPourcent);
    prevBtn?.addEventListener("click", onPrevClick);
    nextBtn?.addEventListener("click", onNextClick);

    return () => {
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", onPointerUp);
      track.removeEventListener("pointercancel", onPointerUp);
      track.removeEventListener("pointerenter", slow);
      track.removeEventListener("pointerleave", resume);
      prevBtn?.removeEventListener("click", onPrevClick);
      nextBtn?.removeEventListener("click", onNextClick);
      stepTween?.kill();
      loop?.kill();
      clones.forEach((clone) => clone.remove());
      gsap.set(track, { clearProps: "transform" });
      wrapper.classList.remove("avis-rangee");
      wrapper.classList.add("overflow-x-auto");
    };
  }, [items]);

  return (
    <div className="relative">
      <button
        ref={prevBtnRef}
        type="button"
        aria-label="Avis précédent"
        className="absolute left-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-veniceblue/15 bg-white text-veniceblue shadow-premium transition-colors hover:bg-rockblue/15 sm:left-3 sm:h-12 sm:w-12"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div ref={wrapperRef} className="overflow-x-auto">
        <div ref={trackRef} className="avis-piste flex w-max">
          {items.map((item) => (
            <CarteAvis key={item.id} avis={item} />
          ))}
        </div>
      </div>
      <button
        ref={nextBtnRef}
        type="button"
        aria-label="Avis suivant"
        className="absolute right-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-veniceblue/15 bg-white text-veniceblue shadow-premium transition-colors hover:bg-rockblue/15 sm:right-3 sm:h-12 sm:w-12"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

function CarteAvis({ avis: item }: { avis: AvisType }) {
  return (
    <figure className="mr-6 flex w-[300px] shrink-0 select-none flex-col rounded-3xl border border-veniceblue/10 bg-white p-7 sm:w-[440px] sm:p-9">
      {item.note ? (
        <div className="flex items-center justify-between gap-3">
          <Stars rating={item.note} size={16} className="text-veniceblue" />
        </div>
      ) : null}
      <blockquote className="mt-5 flex-1 font-display text-[17px] leading-snug text-veniceblue sm:text-lg">
        <span aria-hidden="true" className="mr-1 text-rockblue">
          «
        </span>
        {item.texte}
        <span aria-hidden="true" className="ml-1 text-rockblue">
          »
        </span>
      </blockquote>
      <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-veniceblue/10 pt-5">
        <div>
          <p className="font-semibold text-veniceblue">{item.prenom}</p>
          <p className="mt-0.5 text-sm text-veniceblue/70">{item.date}</p>
        </div>
        <p className="shrink-0 text-xs text-veniceblue/60">Avis {item.source}</p>
      </figcaption>
    </figure>
  );
}
