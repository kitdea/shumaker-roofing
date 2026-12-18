import { organizationRef } from "@/lib/business";
import { toIsoDate } from "@/lib/article-schema";
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/shared/container";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeader } from "@/components/shared/section-header";
import { fetchAllBlogPosts, resolveAuthor, type BlogListItem } from "@/lib/sanity";
import { buildNextMetadata } from "@/lib/seo";
import { urlFor } from "@/lib/sanity-image";
import { SITE_URL, FALLBACK_BLOG_IMAGE, blogPageHref, formatLongDate, sliceBlogPage } from "@/lib/utils";
import { BlogFilter, type BlogPost } from "./blog-filter";

/**
 * Metadata for a listing page: page 1 is /blog, page N gets "Page N" copy and its own canonical.
 * Also emits rel=prev/next (ignored by Google, still used by Bing and for accessibility).
 */
export function buildBlogMetadata(page: number, totalPages: number): Metadata {
  const path = blogPageHref(page);
  const title =
    page === 1
      ? "Shumaker Roofing Blog | Expert Roofing Advice & Updates"
      : `Shumaker Roofing Blog – Page ${page} | Expert Roofing Advice & Updates`;
  const description =
    page === 1
      ? "Follow Shumaker Roofing for the latest roofing tips, maintenance guides, company news, and industry insights. Keep your roof in top shape! Contact us now!"
      : `Page ${page} of the Shumaker Roofing blog: roofing tips, maintenance guides, company news, and industry insights. Keep your roof in top shape! Contact us now!`;

  const metadata = buildNextMetadata(
    { noIndex: false, noFollow: false },
    title,
    description,
    FALLBACK_BLOG_IMAGE,
    "website",
    path,
  );
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, url: path },
    pagination: {
      previous: page > 1 ? SITE_URL + blogPageHref(page - 1) : null,
      next: page < totalPages ? SITE_URL + blogPageHref(page + 1) : null,
    },
  };
}

/** Fetches every post in listing shape. Never throws — returns [] on failure. */
export async function loadBlogPosts(): Promise<BlogPost[]> {
  let rawPosts: BlogListItem[] = [];
  try {
    rawPosts = await fetchAllBlogPosts();
  } catch (err) {
    console.error("Failed to fetch blog posts:", err);
  }

  return rawPosts.map((post) => {
    const imageUrl = urlFor(post.featuredImage) ?? FALLBACK_BLOG_IMAGE;
    const formattedDate = formatLongDate(post.publishedDate ? new Date(post.publishedDate) : new Date());
    const author = resolveAuthor(post);

    return {
      id: post._id,
      slug: post.slug?.current ?? post._id,
      title: post.title || "Untitled",
      description: post.excerpt || "Click to read more about this topic in our detailed insights article.",
      imageUrl,
      formattedDate,
      // Same source as the post page (publishedDate, else creation time) so the two agree.
      datePublished: toIsoDate(post.publishedDate ?? post._createdAt),
      authorName: author.name,
      authorSlug: author.slug,
      categories: post.categories ?? [],
    };
  });
}

function buildBlogSchema(posts: BlogPost[], page: number) {
  const pageUrl = SITE_URL + blogPageHref(page);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": pageUrl + "#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL + "/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": SITE_URL + "/blog" },
          ...(page > 1
            ? [{ "@type": "ListItem", "position": 3, "name": `Page ${page}`, "item": pageUrl }]
            : []),
        ],
      },
      {
        "@type": "Blog",
        "@id": SITE_URL + "/blog#blog",
        "url": pageUrl,
        "name": "Shumaker Roofing Blog",
        "description":
          "Expert roofing tips, maintenance guides, company news, and industry insights from Shumaker Roofing.",
        "publisher": organizationRef(),
        "blogPost": posts.map((p) => ({
          "@type": "BlogPosting",
          // Same @id as the post page's BlogPosting node, so both describe one entity.
          "@id": `${SITE_URL}/blog/${p.slug}#article`,
          "headline": p.title,
          "url": SITE_URL + "/blog/" + p.slug,
          "image": p.imageUrl,
          ...(p.datePublished ? { "datePublished": p.datePublished } : {}),
          "author": {
            "@type": "Person",
            "name": p.authorName,
            ...(p.authorSlug ? { "url": `${SITE_URL}/blog/author/${p.authorSlug}` } : {}),
          },
        })),
      },
    ],
  };
}

/**
 * Server-rendered blog listing. `page` is 1-based and must already be validated
 * against the total page count by the calling route.
 */
export function BlogListing({ allPosts, page }: { allPosts: BlogPost[]; page: number }) {
  const pagePosts = sliceBlogPage(allPosts, page);
  const blogSchema = buildBlogSchema(pagePosts, page);
  // Collect unique categories across all posts, preserve insertion order
  const categories = Array.from(new Set(allPosts.flatMap((p) => p.categories)));

  return (
    <>
      <JsonLd schema={blogSchema} />
      <div className="flex flex-col w-full">
      {/* Page Header */}
      <section className="relative w-full h-[40vh] min-h-[300px] flex items-center bg-secondary">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-slate-900/70" />
          <Image
            src={FALLBACK_BLOG_IMAGE}
            alt="Blog"
            fill
            sizes="100vw"
            className="object-cover opacity-40 mix-blend-overlay"
            priority
            quality={50}
          />
        </div>
        <Container className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-4">
            Blog
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Get the latest updates, expert tips, and industry news from the
            professionals at Shumaker Roofing.
          </p>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeader title="Latest Articles" subtitle="Blog" align="center" />
          <BlogFilter posts={allPosts} categories={categories} currentPage={page} />
        </Container>
      </section>
    </div>
    </>
  );
}
