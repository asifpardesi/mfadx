import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Building2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ScrollReveal } from "./ScrollReveal";

export function PlatformsAndVentures() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-lg shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 dark:border-slate-800 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald">
                <Building2 className="h-3.5 w-3.5" />
                Platforms, Ventures &amp; Freelancing
              </span>
              <h2 className="mt-2 text-xl font-bold text-navy dark:text-white sm:text-2xl">
                Ecosystems I Work With &amp; Businesses I Own
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Owner of <strong>Nawaz Motor KPT</strong> (Khairpur Tamewali) and founder of{" "}
              <strong>MFADX</strong> — available directly and via top freelancing platforms.
            </p>
          </div>

          {/* Logo Strip: Google, Google AdX, Nawaz Motor KPT */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="group flex items-center justify-center rounded-2xl border border-slate-200/80 bg-surface px-6 py-5 transition duration-300 hover:-translate-y-1 hover:border-emerald/50 hover:shadow-md dark:border-slate-800 dark:bg-white">
              <Image
                src="/images/logos/google.png"
                alt="Google ecosystem — Search, Analytics, Business Profile & AdSense"
                width={180}
                height={60}
                className="h-10 w-auto object-contain transition duration-300 group-hover:scale-105"
              />
            </div>

            <div className="group flex items-center justify-center rounded-2xl border border-slate-200/80 bg-surface px-6 py-5 transition duration-300 hover:-translate-y-1 hover:border-emerald/50 hover:shadow-md dark:border-slate-800 dark:bg-white">
              <Image
                src="/images/logos/google-adx.png"
                alt="Google AdX (Authorized Buyers & Google Ad Manager)"
                width={140}
                height={80}
                className="h-14 w-auto object-contain transition duration-300 group-hover:scale-105"
              />
            </div>

            <div className="group flex items-center gap-3.5 rounded-2xl border border-navy/15 bg-gradient-to-br from-navy to-navy-light px-6 py-5 text-white transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold font-heading text-base font-extrabold text-navy shadow">
                NM
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                  Owned Business
                </div>
                <div className="text-base font-extrabold text-white">
                  Nawaz Motor KPT
                </div>
                <div className="text-xs text-slate-300">
                  Khairpur Tamewali, Bahawalpur
                </div>
              </div>
            </div>
          </div>

          {/* Social & Freelancing Channels: Facebook, YouTube, Upwork, Fiverr */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-surface px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-[#1877F2]/50 hover:bg-white dark:border-slate-800 dark:bg-darkbg dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1877F2]/15 text-[#1877F2]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
                  </svg>
                </span>
                <div>
                  <div className="text-sm font-bold text-navy dark:text-white">Facebook</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    @maharfiaznawazofficial
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#1877F2]" />
            </a>

            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-surface px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-[#FF0000]/50 hover:bg-white dark:border-slate-800 dark:bg-darkbg dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF0000]/15 text-[#FF0000]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                </span>
                <div>
                  <div className="text-sm font-bold text-navy dark:text-white">YouTube</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    AdX &amp; SEO Tutorials
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#FF0000]" />
            </a>

            <a
              href={siteConfig.social.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-surface px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-[#14A800]/50 hover:bg-white dark:border-slate-800 dark:bg-darkbg dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14A800]/15 font-heading text-xs font-extrabold text-[#14A800]">
                  Up
                </span>
                <div>
                  <div className="text-sm font-bold text-navy dark:text-white">Upwork</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Freelance SEO &amp; AdX
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#14A800]" />
            </a>

            <a
              href={siteConfig.social.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-surface px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-[#1DBF73]/50 hover:bg-white dark:border-slate-800 dark:bg-darkbg dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1DBF73]/15 font-heading text-xs font-extrabold text-[#1DBF73]">
                  fi.
                </span>
                <div>
                  <div className="text-sm font-bold text-navy dark:text-white">Fiverr</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Freelancing Services
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#1DBF73]" />
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-3 text-xs dark:bg-darkbg">
            <span className="inline-flex items-center gap-2 font-medium text-slate-600 dark:text-slate-300">
              <Briefcase className="h-4 w-4 text-emerald" />
              Available for direct retainers as well as freelance contracts on Upwork &amp; Fiverr.
            </span>
            <Link
              href="/seo-services-international"
              className="font-semibold text-emerald hover:underline"
            >
              Freelance &amp; Remote Workflow →
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
