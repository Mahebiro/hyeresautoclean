import { withBasePath } from "@/lib/basePath";

/**
 * Motif de fond très discret (gouttes bleu clair, quasi transparentes),
 * posé derrière le contenu d'une section sur deux pour rythmer la page.
 * Purement décoratif : masqué aux lecteurs d'écran, sans impact sur le
 * contenu (absolute + pointer-events-none).
 */
export function DropletsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        backgroundImage: `url(${withBasePath("/images/decor/droplets.webp")})`,
        backgroundSize: "640px auto",
        backgroundRepeat: "repeat",
      }}
    />
  );
}
