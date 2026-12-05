import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock, ListOrdered, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
  type BlogCategory,
} from "@/lib/content";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MdxContent } from "@/components/MdxContent";
import { ShareButtons } from "@/components/ShareButtons";
import { FaqAccordion } from "@/components/FaqAccordion";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function defaultServiceForCategory(category: BlogCategory): { href: string; label: string } {
  switch (category) {
    case "AdX":
      return { href: "/services/adx-approval", label: "Google AdX Approval & GAM Setup" };
    case "AdSense":
      return { href: "/services/adsense-approval", label: "AdSense Readiness & Monetization" };
    case "Local SEO":
      return { href: "/services/local-seo", label: "Local SEO & Google Business Profile" };
    case "Social Media":
      return { href: "/services/social-media-marketing", label: "Social Media Marketing & Paid Ads" };
    case "Personal Branding":
      return { href: "/services/content-branding", label: "Content Creation & Personal Branding" };
    default:
      return { href: "/services/seo", label: "Technical & On-Page SEO Services" };
  }
}

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: "Article Not Found",
      description: "The requested blog article could not be found.",
      path: `/blog/${slug}`,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: [post.focusKeyword, ...post.tags].filter(Boolean),
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated || post.date,
    image: post.coverImage,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedBlogPosts(post, 3);
  const serviceInfo = defaultServiceForCategory(post.category);
  const serviceHref = post.relatedServiceHref || serviceInfo.href;
  const canonicalUrl = absoluteUrl(`/blog/${post.slug}`);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  const faqJsonLd = faqSchema(post.faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={blogPostingSchema(post)} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} darkSurface />
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-emerald/20 px-3 py-1 font-semibold text-emerald">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Calendar className="h-3.5 w-3.5" />
              Published {post.date}
              {post.updated ? ` • Updated ${post.updated}` : ""}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTimeMinutes} min read
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-300">{post.description}</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={1200}
            height={630}
            priority
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <ShareButtons url={canonicalUrl} title={post.title} />
            </div>

            <article>
              <MdxContent source={post.content} />
            </article>

            {post.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-200 pt-6 dark:border-slate-800">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <FaqAccordion faqs={post.faqs} />

            {/* Relevant Service CTA Box */}
            <div className="mt-10 rounded-2xl bg-navy p-6 text-white sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                Need Hands-On Help?
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">{serviceInfo.label}</h2>
              <p className="mt-2 text-sm text-slate-300">
                Want Fiaz Nawaz to review your website personally and map out the exact fixes
                for {post.category}?
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={serviceHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-gold-dark"
                >
                  View Service Details <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`${siteConfig.nap.whatsappUrl}?text=${encodeURIComponent(
                    `Hello Fiaz, I just read "${post.title}" and would like help with my site.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Fiaz
                </a>
              </div>
            </div>

            {/* Author Box */}
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
              <Image
                src="/images/fiaz-headshot.jpg"
                alt={siteConfig.ownerName}
                width={84}
                height={84}
                className="h-20 w-20 shrink-0 rounded-2xl object-cover"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald">
                  Written by
                </p>
                <h3 className="text-lg font-bold text-navy dark:text-white">
                  {siteConfig.ownerName} ({siteConfig.brandAlias})
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Google AdX, AdSense & SEO consultant based in Khairpur Tamewali, Bahawalpur
                  with 4+ years of experience serving local Pakistani businesses and global
                  publishers.
                </p>
                <div className="mt-2 flex gap-4 text-xs font-semibold">
                  <Link href="/about" className="text-emerald hover:underline">
                    About Fiaz →
                  </Link>
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-emerald dark:text-slate-300"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar TOC */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {post.headings.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy dark:text-white">
                    <ListOrdered className="h-4 w-4 text-emerald" />
                    Table of Contents
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm">
                    {post.headings.map((heading) => (
                      <li
                        key={heading.id}
                        className={heading.level === 3 ? "pl-4 text-xs" : ""}
                      >
                        <a
                          href={`#${heading.id}`}
                          className="text-slate-600 transition hover:text-emerald dark:text-slate-300"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {related.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-navy dark:text-white">
                    Related Guides
                  </h2>
                  <ul className="mt-3 space-y-3">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/blog/${item.slug}`}
                          className="block text-sm font-semibold text-navy transition hover:text-emerald dark:text-slate-200"
                        >
                          {item.title}
                        </Link>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {item.category} • {item.readingTimeMinutes} min read
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
