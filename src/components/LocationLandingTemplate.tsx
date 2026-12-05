import Link from "next/link";
import { CheckCircle2, Globe2, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { breadcrumbSchema, faqSchema, type FaqItem } from "@/lib/schema";
import { JsonLd } from "./JsonLd";
import { Breadcrumbs } from "./Breadcrumbs";
import { FaqAccordion } from "./FaqAccordion";
import { CtaBanner } from "./CtaBanner";

export interface LocationLandingData {
  slug: string;
  regionBadge: string;
  h1: string;
  intro: string;
  localContextHeading: string;
  localContextParagraphs: string[];
  deliverables: string[];
  targetIndustries: string[];
  remoteOrWorkflowSection?: {
    title: string;
    items: { label: string; detail: string }[];
  };
  faqs: FaqItem[];
  whatsappText: string;
}

export function LocationLandingTemplate({ data }: { data: LocationLandingData }) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: data.regionBadge, path: data.slug },
  ];
  const faqJsonLd = faqSchema(data.faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} darkSurface />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald">
            {data.slug.includes("international") ? (
              <Globe2 className="h-3.5 w-3.5" />
            ) : (
              <MapPin className="h-3.5 w-3.5" />
            )}
            {data.regionBadge}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-5xl">
            {data.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {data.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`${siteConfig.nap.whatsappUrl}?text=${encodeURIComponent(data.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-gold-dark"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold text-navy dark:text-white">
            {data.localContextHeading}
          </h2>
          {data.localContextParagraphs.map((para) => (
            <p
              key={para}
              className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {para}
            </p>
          ))}
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <h2 className="text-xl font-bold text-navy dark:text-white">
              Core SEO & Growth Deliverables
            </h2>
            <ul className="mt-5 space-y-3">
              {data.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <h2 className="text-xl font-bold text-navy dark:text-white">
              Businesses & Publishers Served
            </h2>
            <ul className="mt-5 space-y-3">
              {data.targetIndustries.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {data.remoteOrWorkflowSection && (
          <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <h2 className="text-2xl font-bold text-navy dark:text-white">
              {data.remoteOrWorkflowSection.title}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {data.remoteOrWorkflowSection.items.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 bg-surface p-5 dark:border-slate-800 dark:bg-darkbg"
                >
                  <h3 className="text-base font-bold text-navy dark:text-white">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-navy dark:text-white">
            Explore Other Service Areas
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {siteConfig.locationLinks
              .filter((loc) => loc.href !== data.slug)
              .map((loc) => (
                <Link
                  key={loc.href}
                  href={loc.href}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-navy transition hover:border-emerald hover:text-emerald dark:border-slate-700 dark:text-slate-200"
                >
                  {loc.label}
                </Link>
              ))}
          </div>
        </section>

        <FaqAccordion faqs={data.faqs} />

        <div className="mt-8">
          <CtaBanner
            heading={`Looking for ${data.regionBadge} Support?`}
            description="Reach out directly to Fiaz Nawaz for a transparent SEO audit and practical growth roadmap."
            whatsappText={data.whatsappText}
          />
        </div>
      </div>
    </>
  );
}
