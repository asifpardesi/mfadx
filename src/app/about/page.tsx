import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, Globe2, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { SkillBars } from "@/components/SkillBars";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = buildMetadata({
  title: "About Fiaz Nawaz (Mahar Fiaz Nawaz) — AdX & SEO Specialist",
  description:
    "Learn about Fiaz Nawaz (MFADX), a Google AdX, AdSense, and SEO consultant based in Khairpur Tamewali, Bahawalpur with 4+ years of experience serving local and global clients.",
  path: "/about",
  keywords: ["Fiaz Nawaz", "Mahar Fiaz Nawaz", "MFADX", "AdX SEO consultant Pakistan"],
});

const reasons = [
  {
    title: "Policy-First Monetization",
    description:
      "I never rely on click-bait tricks, invalid traffic, or misleading approval promises. Every site is prepared to meet Google Publisher Policies for long-term stability.",
    icon: ShieldCheck,
  },
  {
    title: "4+ Years Hands-On Experience",
    description:
      "From debugging Core Web Vitals and Next.js/WordPress indexing to setting up Google Ad Manager line items, you get practical execution—not recycled theory.",
    icon: Award,
  },
  {
    title: "Local Roots, Global Standards",
    description:
      "Based in Khairpur Tamewali (District Bahawalpur), I support local Pakistani businesses in person and remotely while serving publishers across the USA, UK, UAE, and Europe.",
    icon: Globe2,
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} darkSurface />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-emerald/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald">
                Entrepreneur • Digital Creator • Strategist
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
                Building Digital Brands, Search Growth &amp; Ad Revenue
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                I&apos;m <strong>{siteConfig.ownerName}</strong> ({siteConfig.brandAlias}), founder
                of <strong>MFADX</strong> and owner of <strong>Nawaz Motor KPT</strong>, based in{" "}
                <span className="text-white">{siteConfig.nap.displayAddress}</span>. Over the
                last 4+ years, I&apos;ve helped content creators, news blogs, and regional
                businesses fix technical SEO barriers, rank in local maps, and monetize
                cleanly through Google AdSense and Google AdX—directly and via Upwork &amp; Fiverr.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={siteConfig.nap.whatsappUrl}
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
                  Work With Me
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm">
                <div className="overflow-hidden rounded-3xl border border-slate-700 bg-navy-light p-2.5 shadow-2xl">
                  <Image
                    src="/images/fiaz-office.jpg"
                    alt="Fiaz Nawaz (MFADX) in office"
                    width={600}
                    height={750}
                    priority
                    className="h-auto w-full rounded-2xl object-cover"
                  />
                </div>
                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-700 bg-navy-light p-2 shadow-xl">
                  <Image
                    src="/images/fiaz-team-meeting.jpg"
                    alt="Fiaz Nawaz leading a digital marketing and SEO strategy meeting"
                    width={800}
                    height={450}
                    className="h-auto w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-bold text-navy dark:text-white sm:text-3xl">
              My Story & Focus
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              I started in blogging and publisher monetization more than four years ago, learning
              firsthand how frustrating it is when a website receives vague &ldquo;Low value
              content&rdquo; rejections or fails to rank despite regular publishing.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Instead of relying on surface-level checklists, I dug deep into how search crawlers
              render pages, how Google Business Profile verifies and ranks local entities, and how
              Google Ad Manager (GAM) and MCM partners evaluate publisher inventory.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Today, MFADX.com is where I publish practical guides from the field and work
              one-on-one with local businesses across Bahawalpur and South Punjab as well as
              international publishers in the USA, UK, UAE, and Europe—including freelance
              projects on Upwork and Fiverr alongside running Nawaz Motor KPT in Khairpur
              Tamewali.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
            <h3 className="text-lg font-bold text-navy dark:text-white">Core Specialties</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
              {[
                "Google AdX readiness & Google Ad Manager (GAM) architecture",
                "AdSense approval audits & ad-experience RPM tuning",
                "Technical SEO (crawling, indexing, Core Web Vitals, schema)",
                "Local SEO & Google Business Profile Map-Pack visibility",
                "Editorial content strategy for niche & news blogs",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-2 rounded-xl bg-surface p-4 text-xs text-slate-600 dark:bg-darkbg dark:text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
              <span>
                <strong>Base:</strong> {siteConfig.nap.displayAddress} — available locally and
                remotely worldwide.
              </span>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <ScrollReveal>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <h2 className="text-2xl font-bold text-navy dark:text-white">
                Technical &amp; Monetization Focus
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Core areas where I deliver hands-on audits, configuration, and growth execution.
              </p>
              <div className="mt-6">
                <SkillBars />
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-navy dark:text-white sm:text-3xl">
            Why Work With Me
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {reasons.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/15 text-emerald">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-14">
          <CtaBanner />
        </div>
      </div>
    </>
  );
}
