import type { MetadataRoute } from "next";
import { company } from "@/content/site-data";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // L'aperçu publié sur GitHub Pages (voir .github/workflows/deploy-pages.yml)
  // ne doit jamais être indexé par les moteurs de recherche : seul le vrai
  // domaine (hyeresautoclean.com, une fois déployé sur Vercel) doit apparaître
  // dans Google, pour éviter tout contenu dupliqué.
  if (process.env.GITHUB_PAGES === "true") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  // Règle générale pour tous les robots, puis une règle explicite par robot
  // d'IA connu (ChatGPT, Claude, Perplexity, Gemini/Google AI Overviews,
  // Bing/Copilot, Apple Intelligence) : beaucoup de ces robots respectent
  // déjà une règle générale "Allow: /", mais une ligne dédiée par agent
  // évite toute ambiguïté et documente clairement l'intention.
  const aiBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "Bingbot",
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiBots.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${company.website}/sitemap.xml`,
  };
}
