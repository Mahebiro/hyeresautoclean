"use client";

import Link from "next/link";
import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { gsap, hasFinePointer, prefersReducedMotion } from "../motion/gsap";

type Variant = "primary" | "secondary" | "ghost" | "outlineLight" | "purple";
type Size = "md" | "lg";

// Couleur de fond, et couleur de « remplissage » qui monte au survol.
// Le site est sur fond sombre : contrastes vérifiés (WCAG AA).
const variantClasses: Record<Variant, { base: string; fill: string }> = {
  // Bouton principal : blanc sur fond sombre.
  primary: {
    base: "bg-white text-neutral-900 shadow-premium disabled:bg-neutral-500",
    fill: "bg-sky-200",
  },
  // Bouton secondaire : contour clair, se remplit de blanc au survol.
  secondary: {
    base: "bg-transparent text-white hover:text-neutral-900 border border-white/50 disabled:text-white/40",
    fill: "bg-white",
  },
  ghost: {
    base: "bg-transparent text-white hover:text-neutral-900 border border-white/25 disabled:text-white/40",
    fill: "bg-white",
  },
  outlineLight: {
    base: "bg-transparent text-white hover:text-neutral-900 border border-white/50 disabled:text-white/40",
    fill: "bg-white",
  },
  // Boutons "Réserver" : fond pourpre de marque, texte blanc.
  purple: {
    base: "bg-purple text-white shadow-premium disabled:bg-neutral-500",
    fill: "bg-purple-light",
  },
};

const sizeClasses: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const baseClasses =
  "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:cursor-not-allowed";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

interface ButtonAsLink extends CommonProps {
  href: string;
  onClick?: () => void;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: undefined;
}

type ButtonProps = ButtonAsLink | ButtonAsButton;

/**
 * Effet magnétique (desktop) : le bouton suit légèrement la souris, puis
 * revient en place avec un retour élastique amorti.
 */
function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const onMove = (event: PointerEvent) => {
      if ((el as unknown as HTMLButtonElement).disabled) return;
      const rect = el.getBoundingClientRect();
      // Attraction proportionnelle, plafonnée : quelques pixels au maximum,
      // même pour les boutons pleine largeur.
      xTo(gsap.utils.clamp(-10, 10, (event.clientX - (rect.left + rect.width / 2)) * 0.25));
      yTo(gsap.utils.clamp(-6, 6, (event.clientY - (rect.top + rect.height / 2)) * 0.35));
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, 0.55)", overwrite: true });
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
    };
  }, []);
  return ref;
}

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const { base, fill } = variantClasses[variant];
  const classes = `${baseClasses} ${base} ${sizeClasses[size]} ${className}`;
  const linkRef = useMagnetic<HTMLAnchorElement>();
  const buttonRef = useMagnetic<HTMLButtonElement>();

  const inner = (
    <>
      {/* Remplissage fluide qui monte depuis le bas au survol. */}
      <span
        aria-hidden="true"
        className={`btn-fill pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ${fill}`}
      />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );

  if ("href" in props && props.href) {
    // Lien interne (chemin commençant par "/") : on passe par next/link pour
    // que le préfixe basePath (aperçu GitHub Pages) soit appliqué — une
    // balise <a> brute pointerait sinon vers la racine du domaine et casserait
    // le lien sur cet aperçu.
    if (props.href.startsWith("/")) {
      return (
        <Link ref={linkRef} href={props.href} onClick={props.onClick} className={classes}>
          {inner}
        </Link>
      );
    }
    return (
      <a ref={linkRef} href={props.href} onClick={props.onClick} className={classes}>
        {inner}
      </a>
    );
  }

  const { type = "button", variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as ButtonAsButton;
  void _v;
  void _s;
  void _c;
  void _ch;
  return (
    <button ref={buttonRef} type={type} className={classes} {...rest}>
      {inner}
    </button>
  );
}
