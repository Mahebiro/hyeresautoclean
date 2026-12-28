import type { PostSummary } from "@/lib/blog";
import { BlogPostCard } from "./BlogPostCard";

export function RelatedPosts({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) return null;
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-veniceblue">À lire aussi</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
