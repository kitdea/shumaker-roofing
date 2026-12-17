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

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { n } = await params;
  const page = parsePage(n);
  return page ? buildBlogMetadata(page) : {};
}

export default async function BlogPaginatedPage({ params }: { params: Params }) {
  const { n } = await params;
  const page = parsePage(n);
  if (!page) notFound();

  const allPosts = await loadBlogPosts();
  if (page > getBlogTotalPages(allPosts.length)) notFound();

  return <BlogListing allPosts={allPosts} page={page} />;
}
