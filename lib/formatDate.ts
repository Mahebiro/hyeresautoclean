/** Date ISO ("2026-11-30") → "30 novembre 2026". */
export function formatFrenchDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
