export const revalidate = 3600;

import { BlogListing, buildBlogMetadata, loadBlogPosts } from "./blog-listing";

export const metadata = buildBlogMetadata(1);

export default async function BlogPage() {
  const allPosts = await loadBlogPosts();
  return <BlogListing allPosts={allPosts} page={1} />;
}
