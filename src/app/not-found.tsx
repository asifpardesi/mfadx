import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description: "The requested page could not be found on MFADX.com.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <span className="rounded-full bg-emerald/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald">
        404 — Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-navy dark:text-white sm:text-5xl">
        That page isn&apos;t here
      </h1>
      <p className="mt-4 max-w-xl text-base text-slate-600 dark:text-slate-300">
        The URL may have moved or been mistyped. Explore our Google AdX, AdSense, SEO guides, or
        head back to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-light"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:border-emerald dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <Search className="h-4 w-4" />
          Browse Blog
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-gold-dark"
        >
          Contact {siteConfig.ownerName}
        </Link>
      </div>
    </section>
  );
}
