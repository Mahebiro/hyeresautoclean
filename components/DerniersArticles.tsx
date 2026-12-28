import { BlogPostCard } from "./blog/BlogPostCard";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { DropletsBackground } from "./ui/DropletsBackground";
import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";
import { getLatestPosts } from "@/lib/blog";

/** Section d'accueil #blog : les 3 derniers articles, lien vers /blog. */
export function DerniersArticles() {
  const posts = getLatestPosts(3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="relative overflow-hidden bg-merino py-20 sm:py-28">
      <DropletsBackground />
      <Container className="relative">
        <SectionHeading eyebrow="Blog & conseils" title="Nos derniers articles" />

        <div className="mx-auto mt-14 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <FadeIn key={post.slug} delay={index * 0.1}>
              <BlogPostCard post={post} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-10 flex justify-center">
            <Button href="/blog" variant="secondary" size="md">
              Voir tous les articles
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
