// ============================================================================
// CATÉGORIES DU BLOG
// ----------------------------------------------------------------------------
// Pour ajouter une catégorie : ajoutez une ligne ici, puis utilisez son
// "label" exact dans le frontmatter des articles (champ "category").
// ============================================================================

export interface BlogCategory {
  slug: string;
  label: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "odeurs-confort", label: "Odeurs & confort" },
  { slug: "taches-sieges", label: "Taches & sièges" },
  { slug: "animaux", label: "Animaux" },
  { slug: "entretien-protection", label: "Entretien & protection" },
  { slug: "prix-conseils-pratiques", label: "Prix & conseils pratiques" },
];

export function categorySlugFromLabel(label: string): string {
  return BLOG_CATEGORIES.find((c) => c.label === label)?.slug ?? label.toLowerCase();
}

export function categoryLabelFromSlug(slug: string): string | undefined {
  return BLOG_CATEGORIES.find((c) => c.slug === slug)?.label;
}
