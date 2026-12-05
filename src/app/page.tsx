import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clapperboard,
  Clock,
  MapPin,
  Megaphone,
  Quote,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllBlogPosts, getAllCaseStudies, getAllTestimonials } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { SampleBadge } from "@/components/SampleBadge";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SkillBars } from "@/components/SkillBars";
import { PlatformsAndVentures } from "@/components/PlatformsAndVentures";
import { ProofShowcase } from "@/components/ProofShowcase";
import { HeroSection } from "@/components/HeroSection";

export const metadata = buildMetadata({
  title: "Fiaz Nawaz – Entrepreneur, Digital Creator & Digital Marketing Expert | MFADX",
  description:
    "Fiaz Nawaz (MFADX) — Entrepreneur, Digital Creator and full-service Digital Marketer: social media marketing, Meta & Google Ads, content & personal branding, SEO, Local SEO, AdSense and Google AdX.",
  path: "/",
  keywords: [
    "Digital Marketing Expert Pakistan",
    "Social Media Marketing",
    "Digital Creator",
    "Digital Marketing Strategist",
    "AdX Approval Expert",
    "Fiaz Nawaz",
    "Mahar Fiaz Nawaz",
    "MFADX",
    "Entrepreneur Digital Creator Pakistan",
    "SEO Expert Bahawalpur",
    "Google AdSense Approval",
    "Local SEO Pakistan",
  ],
});

const homeFaqs = [
  {
    question: "What services does Fiaz Nawaz (MFADX) offer?",
    answer:
      "MFADX is a full-service digital marketing partner: social media marketing, Meta & Google Ads, content creation & personal branding, SEO and Local SEO (Google Business Profile), plus Google AdSense and Google AdX monetization for publishers.",
  },
  {
    question: "Do you guarantee instant AdSense or AdX approval?",
    answer:
      "No. Google and certified MCM partners make every final approval decision based on policy compliance, content originality, and traffic quality. My work focuses on fixing technical and editorial gaps so your site meets official standards cleanly.",
  },
  {
    question: "Do you work with both local Pakistani businesses and international clients?",
    answer:
      "Yes. Based in Khairpur Tamewali, District Bahawalpur, I serve local businesses across Bahawalpur, South Punjab, and all of Pakistan, as well as remote publishers and agencies in the USA, UK, UAE, and Europe.",
  },
  {
    question: "How can I request an audit or start a project?",
    answer:
      "Message directly on WhatsApp at +92 300 7278444 or submit your website URL through the Contact page for a tailored review.",
  },
];

const serviceIcons = [Megaphone, Clapperboard, TrendingUp, ShieldCheck, Search, MapPin];

const pastelCardThemes = [
  "bg-gradient-to-br from-navy via-navy to-navy-light text-white border-navy-light shadow-xl shadow-navy/15",
  "bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/80 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30 border-emerald/25",
  "bg-gradient-to-br from-sky-50/90 via-white to-indigo-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/30 border-slate-200 dark:border-slate-800",
  "bg-gradient-to-br from-amber-50/80 via-white to-emerald-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/20 border-slate-200 dark:border-slate-800",
  "bg-gradient-to-br from-violet-50/90 via-white to-pink-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/30 border-slate-200 dark:border-slate-800",
  "bg-gradient-to-br from-teal-50/90 via-white to-sky-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/30 border-slate-200 dark:border-slate-800",
];

export default function HomePage() {
  const caseStudies = getAllCaseStudies().slice(0, 3);
  const testimonials = getAllTestimonials().slice(0, 4);
  const latestPosts = getAllBlogPosts().slice(0, 3);
  const faqJsonLd = faqSchema(homeFaqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }])} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      {/* Animated Creator Hero */}
      <HeroSection />

      {/* Scrolling Marquee Ticker Strip (Design Idea 3) */}
      <MarqueeStrip />

      {/* Platforms, Owned Businesses (Nawaz Motor KPT) & Freelancing Channels */}
      <PlatformsAndVentures />

      {/* Pastel Frosted Bento Services Grid (Design Ideas 3 & 4) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald">
                Full-Service Digital Marketing
              </span>
              <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-4xl">
                Everything Your Brand Needs to Grow Online
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-emerald hover:text-emerald dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              Request Custom Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.serviceLinks.map((service, idx) => {
            const Icon = serviceIcons[idx % serviceIcons.length];
            const isFeatured = idx === 0;
            return (
              <ScrollReveal key={service.href} delayMs={(idx % 3) * 90}>
                <div
                  className={`group flex h-full flex-col justify-between rounded-3xl border p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    pastelCardThemes[idx % pastelCardThemes.length]
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
                          isFeatured
                            ? "bg-emerald text-white shadow-lg shadow-emerald/30"
                            : "bg-white text-navy shadow-sm dark:bg-slate-800 dark:text-emerald"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          isFeatured
                            ? "bg-gold text-navy"
                            : "bg-white/80 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {isFeatured ? "Most Popular" : `0${idx + 1}`}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 text-lg font-bold ${
                        isFeatured ? "text-white" : "text-navy dark:text-white"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isFeatured
                          ? "text-slate-300"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {service.summary}
                    </p>
                  </div>

                  <Link
                    href={service.href}
                    className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition ${
                      isFeatured
                        ? "text-gold hover:text-white"
                        : "text-navy hover:text-emerald dark:text-white"
                    }`}
                  >
                    Explore service{" "}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Service Areas Strip */}
        <ScrollReveal delayMs={180}>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Dedicated Location Pages
              </span>
              <div className="flex flex-wrap gap-2">
                {siteConfig.locationLinks.map((loc) => (
                  <Link
                    key={loc.href}
                    href={loc.href}
                    className="rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-navy transition hover:bg-emerald hover:text-white dark:bg-darkbg dark:text-slate-200"
                  >
                    {loc.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Multi-Frame Photo Collage + Animated Expertise Bars (Design Idea 3) */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Multi-frame Office + Strategy Meeting Collage */}
            <ScrollReveal className="lg:col-span-6">
              <div className="relative grid grid-cols-12 gap-4">
                <div className="col-span-7 overflow-hidden rounded-3xl border border-slate-200 bg-surface p-2 shadow-lg dark:border-slate-800 dark:bg-darkbg">
                  <Image
                    src="/images/fiaz-headshot.jpg"
                    alt="Fiaz Nawaz — Digital Marketing Strategist and Entrepreneur"
                    width={650}
                    height={820}
                    className="aspect-[4/5] w-full rounded-2xl object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="col-span-5 flex flex-col justify-between gap-4">
                  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-surface p-2 shadow-lg dark:border-slate-800 dark:bg-darkbg">
                    <Image
                      src="/images/fiaz-seated.jpg"
                      alt="Fiaz Nawaz portrait"
                      width={500}
                      height={500}
                      className="aspect-square w-full rounded-2xl object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-surface p-2 shadow-lg dark:border-slate-800 dark:bg-darkbg">
                    <Image
                      src="/images/fiaz-team-meeting.jpg"
                      alt="Strategy meeting with Fiaz Nawaz"
                      width={700}
                      height={450}
                      className="aspect-[4/3] w-full rounded-2xl object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Animated Skill Progress Bars & Counters */}
            <ScrollReveal delayMs={120} className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                Entrepreneur • Digital Creator • Strategist
              </span>
              <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-4xl">
                An Entrepreneur Who Markets Like a Business Owner
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                I run my own businesses, including <strong>Nawaz Motor KPT</strong>, and create content
                every day — so I know what actually brings customers. From viral reels and paid ads to
                Google Maps calls, organic traffic and AdX revenue, every campaign is driven by real data.
              </p>

              <div className="mt-7">
                <SkillBars />
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <div>
                  <div className="text-2xl font-extrabold text-navy dark:text-white sm:text-3xl">
                    <AnimatedCounter target={39} suffix="K+" />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    3-Mo Organic Clicks
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-emerald sm:text-3xl">
                    <AnimatedCounter target={14014} />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    4-Mo GBP Interactions
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-navy dark:text-white sm:text-3xl">
                    <AnimatedCounter target={230} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Direct GBP Calls
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Verified Interactive Search Console & GBP Results Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald">
                Verified Client &amp; Project Proof
              </span>
              <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-4xl">
                Real Search Console &amp; Google Business Profile Results
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="text-sm font-semibold text-emerald hover:underline"
            >
              View full case studies →
            </Link>
          </div>
          <ProofShowcase />
        </ScrollReveal>
      </section>

      {/* Case Studies Preview (Gated by SHOW_DEMO_CONTENT) */}
      {caseStudies.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                  Case Studies
                </span>
                <h2 className="mt-1 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
                  Real Results From Real Dashboards
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="text-sm font-semibold text-emerald hover:underline"
              >
                View all case studies →
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {caseStudies.map((study, idx) => (
              <ScrollReveal key={study.slug} delayMs={idx * 90}>
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1.5 hover:border-emerald/60 hover:shadow-2xl hover:shadow-emerald/10 dark:border-slate-800 dark:bg-slate-900">
                  {study.coverImage && (
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="relative block overflow-hidden border-b border-slate-100 bg-surface dark:border-slate-800 dark:bg-darkbg"
                    >
                      <Image
                        src={study.coverImage}
                        alt={study.title}
                        width={800}
                        height={450}
                        className="aspect-[16/9] w-full object-cover object-top transition duration-700 group-hover:scale-110"
                      />
                      <span className="absolute bottom-3 right-3 rounded-full bg-emerald px-3 py-1 text-xs font-extrabold text-white shadow-lg shadow-emerald/30 transition group-hover:scale-110">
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
                    <h3 className="mt-3 text-lg font-bold text-navy dark:text-white">
                      <Link href={`/case-studies/${study.slug}`} className="hover:text-emerald">
                        {study.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {study.clientLabel} • {study.timeframe}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                    <span className="text-xs font-bold text-emerald">
                      {study.metrics[0]
                        ? `${study.metrics[0].label}: ${study.metrics[0].change}`
                        : study.location}
                    </span>
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="text-xs font-semibold text-navy hover:text-emerald dark:text-white"
                    >
                      Read →
                    </Link>
                  </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials Preview (Gated by SHOW_DEMO_CONTENT, NO Review schema) */}
      {testimonials.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                  Client Feedback
                </span>
                <h2 className="mt-1 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
                  What Publishers &amp; Local Businesses Say
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((item, idx) => (
                <ScrollReveal key={item.id} delayMs={idx * 80}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Quote className="h-5 w-5 text-emerald" />
                        {item.demo && <SampleBadge />}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <div className="text-sm font-bold text-navy dark:text-white">
                        {item.clientLabel}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {item.service} • {item.location}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Blog Posts */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                From the Blog
              </span>
              <h2 className="mt-1 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
                Latest AdX, AdSense &amp; SEO Guides
              </h2>
            </div>
            <Link href="/blog" className="text-sm font-semibold text-emerald hover:underline">
              All articles →
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post, idx) => (
            <ScrollReveal key={post.slug} delayMs={idx * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-emerald/60 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    width={1200}
                    height={630}
                    className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-emerald/15 px-2.5 py-0.5 font-semibold text-emerald">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTimeMinutes} min read
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-navy dark:text-white">
                    <Link href={`/blog/${post.slug}`} className="hover:text-emerald">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                    {post.description}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* FAQ + Final CTA */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <FaqAccordion faqs={homeFaqs} />
        </ScrollReveal>
        <ScrollReveal delayMs={80}>
          <div className="mt-6">
            <CtaBanner />
          </div>
        </ScrollReveal>
      </div>
    </>
  );
}
