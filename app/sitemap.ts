import type { MetadataRoute } from "next";
import { company } from "@/content/site-data";
import { BLOG_CATEGORIES } from "@/content/blog-categories";
import { villes } from "@/content/villes";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const posts = getAllPosts();

  const entries: MetadataRoute.Sitemap = [
    { url: company.website, lastModified: now, changeFrequency: "monthly", priority: 1 },
    {
      url: `${company.website}/zone-intervention`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...villes.map((ville) => ({
      url: `${company.website}/nettoyage-voiture-${ville.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${company.website}/blog`,
      lastModified: posts[0] ? new Date(posts[0].date) : now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...BLOG_CATEGORIES.map((cat) => ({
      url: `${company.website}/blog/categorie/${cat.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...posts.map((post) => ({
      url: `${company.website}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    {
      url: `${company.website}/mentions-legales`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  return entries;
}
