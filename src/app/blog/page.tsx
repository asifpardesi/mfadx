import { getAllBlogPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogDirectory } from "@/components/BlogDirectory";

export const metadata = buildMetadata({
  title: "Blog — Google AdX, AdSense, SEO & Local SEO Guides",
  description:
    "Practical guides and checklists on Google AdX approval, AdSense monetization, technical SEO, and Local SEO by Fiaz Nawaz (MFADX).",
  path: "/blog",
  keywords: ["AdX blog", "AdSense guides", "SEO blog Pakistan", "Local SEO tips"],
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts().map(({ content, headings, faqs, ...summary }) => {
    void content;
    void headings;
    void faqs;
    return summary;
  });

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} darkSurface />
          <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
            MFADX Blog & Guides
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Field-tested tutorials on Google AdX readiness, AdSense monetization, technical SEO,
            and Local SEO for publishers and growing businesses.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BlogDirectory posts={posts} />
      </div>
    </>
  );
}
