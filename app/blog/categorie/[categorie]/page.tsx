import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { BLOG_CATEGORIES, categoryLabelFromSlug } from "@/content/blog-categories";
import { getPostsByCategorySlug } from "@/lib/blog";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((cat) => ({ categorie: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorie: string }>;
}): Promise<Metadata> {
  const { categorie } = await params;
  const label = categoryLabelFromSlug(categorie);
  if (!label) return {};
  const title = `${label} | Blog Hyères Auto Clean`;
  const description = `Tous les articles de la catégorie "${label}" : conseils pratiques pour l'entretien et le nettoyage intérieur de votre voiture.`;
  return {
    title,
    description,
    alternates: { canonical: `/blog/categorie/${categorie}` },
    openGraph: { title, description, url: `/blog/categorie/${categorie}`, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ categorie: string }> }) {
  const { categorie } = await params;
  const label = categoryLabelFromSlug(categorie);
  if (!label) notFound();

  const posts = getPostsByCategorySlug(categorie);
  const breadcrumbItems = [
    { label: "Accueil", href: "/" },
    { label: "Blog & conseils", href: "/blog" },
    { label },
  ];
  const breadcrumb = breadcrumbJsonLd(breadcrumbItems);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <main>
        <Breadcrumb items={breadcrumbItems} />

        <section className="bg-merino py-16 sm:py-20">
          <Container className="max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-veniceblue/70">Catégorie</p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-veniceblue sm:text-4xl">{label}</h1>
          </Container>
        </section>

        <section className="bg-merino pb-20 sm:pb-28">
          <Container>
            <CategoryFilter activeSlug={categorie} />
            {posts.length > 0 ? (
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <BlogPostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <p className="mt-10 text-center text-veniceblue/50">
                Aucun article publié dans cette catégorie pour le moment.
              </p>
            )}
          </Container>
        </section>
      </main>
    </>
  );
}
