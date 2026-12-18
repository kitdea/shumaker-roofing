export const revalidate = 3600;

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogTotalPages } from "@/lib/utils";
import { BlogListing, buildBlogMetadata, loadBlogPosts } from "../../blog-listing";

type Params = Promise<{ n: string }>;

/**
 * Parses the `[n]` segment. Only canonical page numbers >= 2 are valid:
 * "1" is served at /blog (redirected in next.config.mjs), and "02" / "2.0"
 * would be duplicate URLs for page 2.
 */
function parsePage(n: string): number | null {
  const page = Number(n);
  if (!Number.isInteger(page) || page < 2 || String(page) !== n) return null;
  return page;
}

export async function generateStaticParams() {
  const posts = await loadBlogPosts();
  const totalPages = getBlogTotalPages(posts.length);
  return Array.from({ length: totalPages - 1 }, (_, i) => ({ n: String(i + 2) }));
}

/** Resolves the route param to a valid, in-range page plus the posts, or null (=> 404). */
async function resolvePage(params: Params) {
  const page = parsePage((await params).n);
  if (!page) return null;
  const allPosts = await loadBlogPosts();
  return page <= getBlogTotalPages(allPosts.length) ? { page, allPosts } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolved = await resolvePage(params);
  // Out-of-range pages 404; don't give them a title/canonical of their own.
  return resolved ? buildBlogMetadata(resolved.page, getBlogTotalPages(resolved.allPosts.length)) : {};
}

export default async function BlogPaginatedPage({ params }: { params: Params }) {
  const resolved = await resolvePage(params);
  if (!resolved) notFound();

  return <BlogListing allPosts={resolved.allPosts} page={resolved.page} />;
}
