"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, Search, Tag } from "lucide-react";
import type { BlogCategory, BlogPost } from "@/lib/content";

type PostCardItem = Omit<BlogPost, "content" | "headings" | "faqs">;

const CATEGORIES: Array<"All" | BlogCategory> = [
  "All",
  "AdX",
  "AdSense",
  "SEO",
  "Local SEO",
  "Social Media",
  "Personal Branding",
  "Blogging",
];

const POSTS_PER_PAGE = 6;

export function BlogDirectory({ posts }: { posts: PostCardItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = selectedCategory === "All" || post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.focusKeyword.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blog categories">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-navy text-white dark:bg-emerald"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search guides..."
            aria-label="Search blog posts"
            className="w-full rounded-xl border border-slate-200 bg-surface py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-emerald dark:border-slate-700 dark:bg-darkbg dark:text-white"
          />
        </div>
      </div>

      {paginated.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-base font-semibold text-navy dark:text-white">
            No articles matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
              setPage(1);
            }}
            className="mt-4 rounded-xl bg-emerald px-4 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-emerald/60 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  width={1200}
                  height={630}
                  className="aspect-[16/9] w-full object-cover transition duration-300 hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-emerald/15 px-2.5 py-0.5 font-semibold text-emerald">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTimeMinutes} min read
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-navy dark:text-white">
                    <Link href={`/blog/${post.slug}`} className="hover:text-emerald">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">
                    {post.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  {post.tags[0] && (
                    <span className="inline-flex items-center gap-1">
                      <Tag className="h-3.5 w-3.5 text-emerald" />
                      {post.tags[0]}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy disabled:opacity-40 dark:border-slate-700 dark:text-white"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => setPage(pageNum)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                pageNum === safePage
                  ? "bg-navy text-white dark:bg-emerald"
                  : "border border-slate-300 text-navy dark:border-slate-700 dark:text-white"
              }`}
            >
              {pageNum}
            </button>
          ))}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy disabled:opacity-40 dark:border-slate-700 dark:text-white"
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
