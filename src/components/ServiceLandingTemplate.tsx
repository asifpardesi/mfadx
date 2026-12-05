import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { breadcrumbSchema, faqSchema, type FaqItem } from "@/lib/schema";
import { JsonLd } from "./JsonLd";
import { Breadcrumbs } from "./Breadcrumbs";
import { FaqAccordion } from "./FaqAccordion";
import { CtaBanner } from "./CtaBanner";

export interface ServiceLandingData {
  slug: string;
  badge: string;
  h1: string;
  subtitle: string;
  overview: string;
  included: string[];
  processSteps: { step: string; title: string; detail: string }[];
  whoItIsFor: string[];
  pricingPlaceholder: {
    startingLabel: string;
    note: string;
    packages: { name: string; price: string; scope: string }[];
  };
  faqs: FaqItem[];
  ctaHeading: string;
  ctaDescription: string;
  whatsappText: string;
}

export function ServiceLandingTemplate({ data }: { data: ServiceLandingData }) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/adx-approval" },
    { name: data.badge, path: data.slug },
  ];

  const faqJsonLd = faqSchema(data.faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} darkSurface />
          <span className="inline-block rounded-full bg-emerald/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald">
            {data.badge}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-5xl">
            {data.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {data.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`${siteConfig.nap.whatsappUrl}?text=${encodeURIComponent(data.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Discuss on WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-gold-dark"
            >
              Request Site Review
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold text-navy dark:text-white">Overview</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {data.overview}
          </p>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <h2 className="text-xl font-bold text-navy dark:text-white">
              What&apos;s Included
            </h2>
            <ul className="mt-5 space-y-3">
              {data.included.map((item) => (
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
            <h2 className="text-xl font-bold text-navy dark:text-white">Who It&apos;s For</h2>
            <ul className="mt-5 space-y-3">
              {data.whoItIsFor.map((item) => (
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

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-navy dark:text-white sm:text-3xl">
            Step-by-Step Process
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="inline-block rounded-lg bg-emerald/15 px-2.5 py-1 text-xs font-bold text-emerald">
                  {step.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-navy dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-navy dark:text-white">
                {data.pricingPlaceholder.startingLabel}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {data.pricingPlaceholder.note}
              </p>
            </div>
            <Link
              href="/contact"
              className="rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-light dark:bg-emerald"
            >
              Get Custom Quote
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {data.pricingPlaceholder.packages.map((pkg) => (
              <div
                key={pkg.name}
                className="rounded-xl border border-slate-200 bg-surface p-5 dark:border-slate-800 dark:bg-darkbg"
              >
                <h3 className="text-base font-bold text-navy dark:text-white">{pkg.name}</h3>
                <p className="mt-2 text-xl font-extrabold text-emerald">{pkg.price}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{pkg.scope}</p>
              </div>
            ))}
          </div>
        </section>

        <FaqAccordion faqs={data.faqs} />

        <div className="mt-8">
          <CtaBanner
            heading={data.ctaHeading}
            description={data.ctaDescription}
            whatsappText={data.whatsappText}
          />
        </div>
      </div>
    </>
  );
}
