import type { Metadata } from "next";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { company } from "@/content/site-data";
import { getAllPosts } from "@/lib/blog";
import { breadcrumbJsonLd } from "@/lib/jsonld";

const title = "Blog & conseils | Hyères Auto Clean";
const description =
  "Conseils pratiques pour l'entretien et le nettoyage intérieur de votre voiture : odeurs, taches, poils d'animaux, protection des plastiques et plus encore.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const breadcrumbItems = [{ label: "Accueil", href: "/" }, { label: "Blog & conseils" }];

export default function BlogPage() {
  const posts = getAllPosts();
  const breadcrumb = breadcrumbJsonLd(breadcrumbItems);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <main>
        <Breadcrumb items={breadcrumbItems} />

        <section className="bg-merino py-16 sm:py-20">
          <Container className="max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-veniceblue/70">
              {company.name}
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-veniceblue sm:text-4xl">
              Blog &amp; conseils
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-veniceblue/70">
              Des conseils concrets pour garder un intérieur de voiture propre et agréable entre deux
              nettoyages : odeurs, taches, poils d&apos;animaux, protection des plastiques, et plus encore.
            </p>
          </Container>
        </section>

        <section className="bg-merino pb-20 sm:pb-28">
          <Container>
            <CategoryFilter />
            {posts.length > 0 ? (
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <BlogPostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <p className="mt-10 text-center text-veniceblue/50">Aucun article publié pour le moment.</p>
            )}
          </Container>
        </section>
      </main>
    </>
  );
}
