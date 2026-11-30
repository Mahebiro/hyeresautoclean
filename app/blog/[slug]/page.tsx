import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleCtaBox } from "@/components/blog/ArticleCtaBox";
import { AuthorBox } from "@/components/blog/AuthorBox";
import { FaqBlock } from "@/components/blog/FaqBlock";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { categorySlugFromLabel } from "@/content/blog-categories";
import { company } from "@/content/site-data";
import { withBasePath } from "@/lib/basePath";
import { formatFrenchDate } from "@/lib/formatDate";
import { getAllSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: `${post.title} | Blog Hyères Auto Clean`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [withBasePath(post.cover)],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [withBasePath(post.cover)],
    },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 3);
  const categorySlug = categorySlugFromLabel(post.category);

  const breadcrumbItems = [
    { label: "Accueil", href: "/" },
    { label: "Blog & conseils", href: "/blog" },
    { label: post.category, href: `/blog/categorie/${categorySlug}` },
    { label: post.title },
  ];
  const breadcrumb = breadcrumbJsonLd(breadcrumbItems);

  const articleUrl = `${company.website}/blog/${post.slug}`;
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${company.website}${post.cover}`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    author: {
      "@type": "Person",
      name: "Mahé Biro",
      url: `${company.website}/#histoire`,
    },
    publisher: {
      "@type": "AutoWash",
      name: company.name,
      url: company.website,
    },
  };

  const faqJsonLd = post.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }} />
      {faqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      ) : null}

      <main>
        <Breadcrumb items={breadcrumbItems} />

        <article className="bg-[#0f0f0f] py-16 sm:py-20">
          <Container className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">{post.category}</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-neutral-400">
              Publié le {formatFrenchDate(post.date)}
              {post.updated && post.updated !== post.date ? ` · Mis à jour le ${formatFrenchDate(post.updated)}` : ""}
              {" · "}
              {post.readingTime} min de lecture
            </p>

            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <Image
                src={withBasePath(post.cover)}
                alt={post.coverAlt}
                fill
                priority
                sizes="(min-width: 1024px) 768px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-8 rounded-2xl border border-sky-300/20 bg-sky-300/[0.06] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">En bref</p>
              <p className="mt-2 leading-relaxed text-neutral-100">{post.enBref}</p>
            </div>

            <div className="mt-8">
              <TableOfContents items={post.toc} />
            </div>

            {/* Contenu rendu côté serveur à partir du Markdown (lisible sans JavaScript). */}
            <div
              className="prose prose-invert mt-10 max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-sky-300 prose-strong:text-white"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />

            <div className="mt-12">
              <AuthorBox />
            </div>

            {post.faq?.length ? (
              <div className="mt-12">
                <FaqBlock items={post.faq} />
              </div>
            ) : null}

            <div className="mt-12">
              <ArticleCtaBox />
            </div>
          </Container>
        </article>

        {related.length > 0 ? (
          <section className="bg-[#0f0f0f] pb-20 sm:pb-28">
            <Container className="max-w-5xl">
              <RelatedPosts posts={related} />
            </Container>
          </section>
        ) : null}
      </main>
    </>
  );
}
