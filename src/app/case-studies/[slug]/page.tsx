import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SampleBadge } from "@/components/SampleBadge";
import { MetricChart } from "@/components/MetricChart";
import { MdxContent } from "@/components/MdxContent";
import { CtaBanner } from "@/components/CtaBanner";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return buildMetadata({
      title: "Case Study Not Found",
      description: "The requested case study is unavailable.",
      path: `/case-studies/${slug}`,
    });
  }
  return buildMetadata({
    title: study.title,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    keywords: [study.category, study.location, "MFADX case study"],
  });
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
    { name: study.clientLabel, path: `/case-studies/${study.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} darkSurface />
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-emerald/20 px-3 py-1 text-xs font-semibold text-emerald">
              {study.category}
            </span>
            {study.demo && <SampleBadge label="Sample Case Study" />}
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            {study.title}
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            {study.clientLabel} • {study.location} • Timeframe: {study.timeframe}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {study.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {metric.label}
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-emerald">{metric.after}</span>
                <span className="rounded-md bg-emerald/15 px-2 py-0.5 text-xs font-bold text-emerald">
                  {metric.change}
                </span>
              </div>
              {metric.before !== "—" && (
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Before: {metric.before}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <MetricChart data={study.chartData} />
            {study.proofImages.map((src, idx) => (
              <figure
                key={src}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <a href={src} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-xl">
                  <Image
                    src={src}
                    alt={`${study.title} — verified analytics screenshot ${idx + 1}`}
                    width={1200}
                    height={700}
                    className="w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                  />
                </a>
                <figcaption className="mt-2 px-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Real screenshot from the client&apos;s Google dashboard (click to enlarge)
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
            <h2 className="text-base font-bold text-navy dark:text-white">Key Actions Taken</h2>
            <ul className="mt-4 space-y-3">
              {study.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href={study.serviceHref}
              className="mt-6 inline-block rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-light dark:bg-emerald"
            >
              Explore Related Service
            </Link>
          </div>
        </div>

        <article className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <MdxContent source={study.content} />
        </article>

        <div className="mt-8 flex items-center justify-between">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-emerald dark:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All Case Studies
          </Link>
        </div>

        <div className="mt-10">
          <CtaBanner />
        </div>
      </div>
    </>
  );
}
