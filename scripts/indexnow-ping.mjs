#!/usr/bin/env node
/**
 * Prévient IndexNow (utilisé par Bing, et par plusieurs assistants IA qui
 * s'appuient sur l'index Bing) que des pages du site ont été publiées ou
 * mises à jour, en lisant directement le sitemap en ligne.
 *
 * Usage : après un déploiement, lancez simplement :
 *   node scripts/indexnow-ping.mjs
 *
 * Ce script est à lancer manuellement (ou depuis une étape de CI/CD après
 * le déploiement). Voir le rapport final pour l'explication complète.
 */

const SITE = "https://hyeresautoclean.com";
const KEY = "4301c50f7ee0db22f17eb12a0354fb63";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;

async function main() {
  const sitemapRes = await fetch(`${SITE}/sitemap.xml`);
  if (!sitemapRes.ok) {
    throw new Error(`Impossible de récupérer le sitemap (HTTP ${sitemapRes.status})`);
  }
  const xml = await sitemapRes.text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

  if (urlList.length === 0) {
    throw new Error("Aucune URL trouvée dans le sitemap.");
  }

  console.log(`${urlList.length} URL trouvées dans le sitemap. Envoi à IndexNow…`);

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  console.log(`IndexNow a répondu : HTTP ${res.status}`);
  if (!res.ok) {
    console.log(await res.text());
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
