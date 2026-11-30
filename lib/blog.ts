import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { categoryLabelFromSlug } from "@/content/blog-categories";

const BLOG_DIR = path.join(process.cwd(), "content/blog");
const WORDS_PER_MINUTE = 200;

export interface PostFaqItem {
  question: string;
  answer: string;
}

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  cover: string;
  coverAlt: string;
  enBref: string;
  faq?: PostFaqItem[];
}

export interface PostSummary extends PostFrontmatter {
  slug: string;
  readingTime: number;
}

export interface TocItem {
  id: string;
  text: string;
}

export interface Post extends PostSummary {
  html: string;
  toc: TocItem[];
}

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  value?: string;
  children?: HastNode[];
};

function hastToText(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  if (node.children) return node.children.map(hastToText).join("");
  return "";
}

/** Nombre de mots approximatif (markdown brut, sans blocs de code). */
function countWords(markdown: string): number {
  const stripped = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/[#>*_~\-]/g, " ");
  return stripped.split(/\s+/).filter(Boolean).length;
}

export function estimateReadingTime(markdown: string): number {
  return Math.max(1, Math.round(countWords(markdown) / WORDS_PER_MINUTE));
}

/** Markdown → HTML (rendu complet côté serveur) + sommaire (H2). */
export async function renderMarkdown(markdown: string): Promise<{ html: string; toc: TocItem[] }> {
  const toc: TocItem[] = [];
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(() => (tree: HastNode) => {
      visit(tree, "element", (node: HastNode) => {
        if (node.tagName === "h2") {
          const id = node.properties?.id as string | undefined;
          if (id) toc.push({ id, text: hastToText(node) });
        }
      });
    })
    .use(rehypeStringify)
    .process(markdown);
  return { html: String(file), toc };
}

function listMarkdownFiles(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  // IDEES.md n'est pas un article : c'est un mémo de sujets à venir.
  return fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md") && f.toUpperCase() !== "IDEES.MD");
}

function readPostFile(filename: string) {
  const slug = filename.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  return { slug, data: data as PostFrontmatter, content };
}

export function getAllSlugs(): string[] {
  return listMarkdownFiles().map((f) => f.replace(/\.md$/, ""));
}

export function getAllPosts(): PostSummary[] {
  return listMarkdownFiles()
    .map((filename) => {
      const { slug, data, content } = readPostFile(filename);
      return { ...data, slug, readingTime: estimateReadingTime(content) };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filename = `${slug}.md`;
  if (!fs.existsSync(path.join(BLOG_DIR, filename))) return null;
  const { data, content } = readPostFile(filename);
  const { html, toc } = await renderMarkdown(content);
  return { ...data, slug, readingTime: estimateReadingTime(content), html, toc };
}

export function getPostsByCategorySlug(categorySlug: string): PostSummary[] {
  const label = categoryLabelFromSlug(categorySlug);
  if (!label) return [];
  return getAllPosts().filter((p) => p.category === label);
}

export function getRelatedPosts(current: Pick<PostSummary, "slug" | "category">, count = 3): PostSummary[] {
  const others = getAllPosts().filter((p) => p.slug !== current.slug);
  const sameCategory = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, count);
}

export function getLatestPosts(count = 3): PostSummary[] {
  return getAllPosts().slice(0, count);
}
