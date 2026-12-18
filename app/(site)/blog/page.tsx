export const revalidate = 3600;

import type { Metadata } from "next";
import { getBlogTotalPages } from "@/lib/utils";
import { BlogListing, buildBlogMetadata, loadBlogPosts } from "./blog-listing";

// Needs the post count (for rel=next), so this can't be a static `metadata` export.
export async function generateMetadata(): Promise<Metadata> {
  const allPosts = await loadBlogPosts();
  return buildBlogMetadata(1, getBlogTotalPages(allPosts.length));
}

export default async function BlogPage() {
  const allPosts = await loadBlogPosts();
  return <BlogListing allPosts={allPosts} page={1} />;
}
