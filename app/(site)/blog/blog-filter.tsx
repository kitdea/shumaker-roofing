"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight, Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn, blogPageHref, getBlogTotalPages, sliceBlogPage } from "@/lib/utils";

/** Inactive pagination control: outline Button + this page's hover treatment. */
const PAGE_BUTTON_CLASS =
  "text-foreground/70 hover:bg-background hover:border-primary hover:text-primary";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  formattedDate: string;
  /** ISO publish date for JSON-LD; undefined when the post has no valid date. */
  datePublished?: string;
  authorName: string;
  authorSlug: string | null;
  categories: string[];
};

interface BlogFilterProps {
  /** Every post. Used for client-side search/category filtering. */
  posts: BlogPost[];
  categories: string[];
  /** Page shown when no filter is active (1-based, from the /blog/page/[n] route). */
  currentPage: number;
}

function PageControl({
  target,
  label,
  active = false,
  disabled = false,
  hrefFor,
  onSelect,
  prefetch,
  children,
}: {
  target: number;
  label: string;
  active?: boolean;
  disabled?: boolean;
  hrefFor?: (n: number) => string;
  onSelect: (n: number) => void;
  prefetch?: false;
  children: React.ReactNode;
}) {
  return (
    <Button
      variant={active ? "default" : "outline"}
      size="icon"
      className={cn("font-semibold", !active && PAGE_BUTTON_CLASS)}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      disabled={disabled}
      onClick={hrefFor ? undefined : () => onSelect(target)}
      asChild={Boolean(hrefFor) && !disabled}
    >
      {hrefFor && !disabled ? (
        <Link href={hrefFor(target)} prefetch={prefetch}>
          {children}
        </Link>
      ) : (
        children
      )}
    </Button>
  );
}

/**
 * Pagination control. With `hrefFor` it renders real links (crawlable, own URL);
 * without it, buttons calling `onSelect` (used only for filtered results, which
 * have no URL of their own).
 */
function Pager({
  page,
  totalPages,
  hrefFor,
  onSelect,
}: {
  page: number;
  totalPages: number;
  hrefFor?: (n: number) => string;
  onSelect: (n: number) => void;
}) {
  const shared = { hrefFor, onSelect };
  return (
    <nav aria-label="Blog pagination" className="flex items-center justify-center gap-2 mt-12">
      <PageControl {...shared} target={page - 1} label="Previous page" disabled={page === 1}>
        <ChevronLeft className="h-4 w-4" />
      </PageControl>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        // Numbered links skip prefetch: each prefetch fetches a full page payload.
        <PageControl
          {...shared}
          key={n}
          target={n}
          label={`Page ${n}`}
          active={page === n}
          prefetch={false}
        >
          {n}
        </PageControl>
      ))}
      <PageControl {...shared} target={page + 1} label="Next page" disabled={page === totalPages}>
        <ChevronRight className="h-4 w-4" />
      </PageControl>
    </nav>
  );
}

export function BlogFilter({ posts, categories, currentPage }: BlogFilterProps) {
  const [{ search, activeCategory }, setFilters] = useState({
    search: "",
    activeCategory: "All",
  });
  // Page within *filtered* results only. Unfiltered pagination is URL-driven.
  const [filterPage, setFilterPage] = useState(1);

  // Any filter change resets to page 1 — keeping the reset here means a future
  // filter can't forget it.
  const updateFilters = (patch: Partial<{ search: string; activeCategory: string }>) => {
    setFilters((f) => ({ ...f, ...patch }));
    setFilterPage(1);
  };

  const isFiltering = search.trim() !== "" || activeCategory !== "All";

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.categories.includes(activeCategory);
      const matchesSearch = !q || post.title.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [posts, search, activeCategory]);

  // Unfiltered: the route's page (real URLs, server-rendered). Filtered: client state.
  const source = isFiltering ? filtered : posts;
  const page = isFiltering ? filterPage : currentPage;
  const totalPages = getBlogTotalPages(source.length);
  const paginated = sliceBlogPage(source, page);

  return (
    <div>
      <div className="flex flex-col gap-6 mb-12">
        <div className="relative max-w-lg mx-auto w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            placeholder="Search articles..."
            className="h-12 w-full rounded-md border border-input bg-background pl-11 pr-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
          {search && (
            <button
              onClick={() => updateFilters({ search: "" })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => updateFilters({ activeCategory: cat })}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors",
                  activeCategory === cat
                    ? "bg-primary text-white border-primary"
                    : "bg-background text-foreground/70 border-border hover:border-primary hover:text-primary"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginated.map((post) => (
            <Card
              key={post.id}
              className="border-border/50 shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col h-full"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative h-56 w-full overflow-hidden block bg-muted"
              >
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                  {post.categories.map((cat, idx) => (
                    <div
                      key={idx}
                      className="bg-primary text-white text-xs font-bold uppercase py-1 px-3 rounded-md"
                    >
                      {cat}
                    </div>
                  ))}
                </div>
              </Link>
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" /> {post.formattedDate}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />{" "}
                    {post.authorSlug ? (
                      <Link
                        href={`/blog/author/${post.authorSlug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {post.authorName}
                      </Link>
                    ) : (
                      post.authorName
                    )}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group-hover:text-primary transition-colors"
                >
                  <h3 className="text-xl font-heading font-bold mb-3">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-foreground/70 mb-6 flex-1 line-clamp-3">
                  {post.description}
                </p>
                <Button
                  variant="link"
                  className="p-0 h-auto justify-start font-semibold text-primary"
                  asChild
                >
                  <Link href={`/blog/${post.slug}`}>
                    READ MORE <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">
            No articles found{search ? ` for "${search}"` : ""}.
          </p>
          <button
            onClick={() => updateFilters({ search: "", activeCategory: "All" })}
            className="mt-4 text-primary font-semibold hover:underline text-sm"
          >
            Clear filters
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <Pager
          page={page}
          totalPages={totalPages}
          hrefFor={isFiltering ? undefined : blogPageHref}
          onSelect={setFilterPage}
        />
      )}
    </div>
  );
}
