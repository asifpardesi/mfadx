import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";
import { getAllCaseStudies } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SampleBadge } from "@/components/SampleBadge";
import { CtaBanner } from "@/components/CtaBanner";
import { ProofShowcase } from "@/components/ProofShowcase";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = buildMetadata({
  title: "Case Studies — Real SEO, Local SEO & Monetization Results",
  description:
    "Real Google Search Console and Google Business Profile results: 10x organic growth, 8.4x healthcare impressions, 14,014 GBP actions and 39K clicks in 3 months.",
  path: "/case-studies",
  keywords: ["AdX case study", "Local SEO case study Bahawalpur", "MFADX portfolio"],
});

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} darkSurface />
          <h1 className="text-3xl font-extrabold text-white sm:text-5xl">Case Studies</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Real results from real dashboards — how SEO, Local SEO and smart digital marketing
            turn into clicks, calls and revenue.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="mb-14">
          <div className="mb-6">
            <span className="inline-block rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald">
              Verified Analytics Snapshots
            </span>
            <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
              Search Console &amp; Google Business Profile Performance
            </h2>
          </div>
          <ProofShowcase />
        </section>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-navy dark:text-white">
            Detailed Strategy Breakdowns
          </h2>
        </div>

        {studies.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <BarChart3 className="mx-auto h-10 w-10 text-emerald" />
            <h2 className="mt-4 text-xl font-bold text-navy dark:text-white">
              Case Studies Coming Soon
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
              Detailed client case studies are currently hidden or being finalized. Reach out on
              WhatsApp to discuss examples relevant to your niche.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {studies.map((study, idx) => (
              <ScrollReveal key={study.slug} delayMs={(idx % 2) * 100}>
              <article
                className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1.5 hover:border-emerald/60 hover:shadow-2xl hover:shadow-emerald/10 dark:border-slate-800 dark:bg-slate-900"
              >
                {study.coverImage && (
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="relative block overflow-hidden border-b border-slate-100 bg-surface dark:border-slate-800 dark:bg-darkbg"
                  >
                    <Image
                      src={study.coverImage}
                      alt={study.title}
                      width={1000}
                      height={560}
                      className="aspect-[16/8] w-full object-cover object-top transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                      Verified Result
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full bg-emerald px-3 py-1 text-xs font-extrabold text-white shadow-lg shadow-emerald/30">
                      {study.metrics[0]?.change}
                    </span>
                  </Link>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald/15 px-2.5 py-0.5 text-xs font-semibold text-emerald">
                      {study.category}
                    </span>
                    {study.demo && <SampleBadge />}
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-navy dark:text-white">
                    <Link href={`/case-studies/${study.slug}`} className="hover:text-emerald">
                      {study.title}
                    </Link>
                  </h2>

                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {study.clientLabel} • {study.location} • {study.timeframe}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {study.summary}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-surface p-3 dark:bg-darkbg">
                    {study.metrics.slice(0, 3).map((metric) => (
                      <div key={metric.label}>
                        <div className="text-sm font-extrabold text-emerald">
                          {metric.change}
                        </div>
                        <div className="text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/case-studies/${study.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-emerald dark:text-white"
                >
                  View Breakdown <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                </div>
              </article>
              </ScrollReveal>
            ))}
          </div>
        )}

        <div className="mt-14">
          <CtaBanner />
        </div>
      </div>
    </>
  );
}
