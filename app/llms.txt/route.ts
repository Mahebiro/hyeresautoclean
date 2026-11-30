import { addons, company, formulas, serviceCities } from "@/content/site-data";
import { villes } from "@/content/villes";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";

/**
 * /llms.txt : repère de confiance pour les assistants IA (ChatGPT,
 * Perplexity, Claude, Gemini…) qui résument ou citent ce site. Généré
 * automatiquement à partir des mêmes données que le reste du site
 * (content/site-data.ts, content/villes.ts, content/blog/*.md) : toujours
 * cohérent, rien à maintenir en double.
 */
export function GET() {
  const posts = getAllPosts();
  const activeAddons = addons.filter((a) => a.active);

  const lines: string[] = [];
  lines.push(`# ${company.name}`);
  lines.push("");
  lines.push(`> ${company.activity}, directement chez le client, à ${serviceCities.join(", ")} (Var, France).`);
  lines.push("");
  lines.push(`- Fondateur : Mahé Biro`);
  lines.push(`- Zone desservie : ${serviceCities.join(", ")}, et communes alentour du Var`);
  lines.push(`- ${company.travelFees}`);
  lines.push(`- Horaires : ${company.hours}`);
  lines.push(`- Téléphone : ${company.phone}`);
  lines.push(`- Email : ${company.email}`);
  lines.push(`- Instagram : ${company.instagramUrl}`);
  lines.push(`- Site : ${company.website}`);
  lines.push("");
  lines.push("## Formules");
  lines.push("");
  for (const formula of formulas) {
    lines.push(
      `- ${formula.name} — ${formula.priceFrom} € (${formula.duration}) : ${formula.features.join(", ")}.${
        formula.excluded?.length ? ` Non inclus : ${formula.excluded.map((e) => e.label).join(", ")}.` : ""
      }`,
    );
  }
  if (activeAddons.length > 0) {
    lines.push("");
    lines.push("## Suppléments");
    lines.push("");
    for (const addon of activeAddons) {
      const price = addon.priceMax ? `${addon.price} à ${addon.priceMax} €` : `${addon.price} €`;
      lines.push(`- ${addon.label} : +${price}${addon.description ? ` (${addon.description})` : ""}`);
    }
  }
  lines.push("");
  lines.push("## Ce que ce service fait, et ne fait pas");
  lines.push("");
  lines.push(
    "- Fait : nettoyage intérieur complet (habitacle, plastiques, tapis et moquettes, vitres intérieures, coffre, et sièges en formule Confort), à domicile.",
  );
  lines.push(
    "- Ne fait pas : detailing, rénovation, garantie sur les taches incrustées anciennes, lustrage de carrosserie, nettoyage extérieur.",
  );
  lines.push("");
  lines.push("## Pages importantes");
  lines.push("");
  lines.push(`- ${company.website}/ — Accueil : présentation, formules, réservation, avis, FAQ.`);
  lines.push(`- ${company.website}/zone-intervention — Liste des communes desservies dans le Var.`);
  for (const ville of villes) {
    lines.push(`- ${company.website}/nettoyage-voiture-${ville.slug} — ${ville.h1}.`);
  }
  lines.push(`- ${company.website}/blog — Blog & conseils : articles pratiques sur l'entretien automobile.`);
  lines.push(`- ${company.website}/mentions-legales — Mentions légales.`);
  lines.push("");
  lines.push("## Articles du blog");
  lines.push("");
  for (const post of posts) {
    lines.push(`- ${company.website}/blog/${post.slug} — ${post.title} : ${post.description}`);
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
