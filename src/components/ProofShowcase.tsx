"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, TrendingUp, X } from "lucide-react";

interface ProofItem {
  id: string;
  tabLabel: string;
  platform: "Google Search Console" | "Google Business Profile";
  title: string;
  highlightMetric: string;
  subMetric: string;
  timeframe: string;
  summary: string;
  image: string;
}

const proofItems: ProofItem[] = [
  {
    id: "gsc-39k",
    tabLabel: "39K Organic Clicks",
    platform: "Google Search Console",
    title: "39,000 Clicks & 283,000 Impressions in 3 Months",
    highlightMetric: "39K Clicks",
    subMetric: "283K Impressions • 13.8% Avg CTR",
    timeframe: "3-Month Window",
    summary:
      "Strong search-intent targeting and CTR optimization driving 13.8% average click-through rate across high-volume queries.",
    image: "/images/proof-gsc-39k.png",
  },
  {
    id: "gsc-10k",
    tabLabel: "10x YoY Growth",
    platform: "Google Search Console",
    title: "10.1K Clicks vs 1.05K Previous Year (Nearly 10x Growth)",
    highlightMetric: "10.1K Clicks",
    subMetric: "201K Impressions • Avg Pos 5.3 (up from 8.6)",
    timeframe: "28-Day YoY Comparison",
    summary:
      "Technical SEO cleanup, internal linking, and page-1 ranking gains boosted CTR from 1.2% to 5.0% and clicks nearly 10x year-over-year.",
    image: "/images/proof-gsc-10k.jpg",
  },
  {
    id: "gbp-14k",
    tabLabel: "14,014 GBP Actions",
    platform: "Google Business Profile",
    title: "14,014 Google Business Profile Interactions in 4 Months",
    highlightMetric: "14,014 Interactions",
    subMetric: "Calls, Directions & Website Clicks",
    timeframe: "Mar 2025 – Jul 2025",
    summary:
      "Local SEO category tuning, consistent NAP citations, and Google Business Profile optimization driving steady customer actions.",
    image: "/images/gbp-performance-proof.jpg",
  },
  {
    id: "gbp-calls",
    tabLabel: "230 Direct Calls",
    platform: "Google Business Profile",
    title: "230 Direct Customer Calls From Google Maps",
    highlightMetric: "230 Calls",
    subMetric: "Steady Monthly Inbound Leads",
    timeframe: "Mar 2025 – Aug 2025",
    summary:
      "High-intent local searchers calling directly from Google Business Profile listings across 6 consecutive months.",
    image: "/images/proof-gbp-calls.png",
  },
  {
    id: "gsc-clinic",
    tabLabel: "8.4x Impressions Lift",
    platform: "Google Search Console",
    title: "Healthcare Site: 46.1K Impressions vs 5.49K Previous Year",
    highlightMetric: "1.23K Clicks",
    subMetric: "46.1K Impressions (up from 5.49K)",
    timeframe: "3-Month YoY Comparison",
    summary:
      "Service-page optimization and schema improvements for a healthcare client (greenbayintegrativehealth.com) lifting clicks nearly 2.7x and impressions over 8x.",
    image: "/images/proof-gsc-clinic.jpg",
  },
];

export function ProofShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const active = proofItems[activeIndex];
  const prev = () =>
    setActiveIndex((i) => (i - 1 + proofItems.length) % proofItems.length);
  const next = () => setActiveIndex((i) => (i + 1) % proofItems.length);

  return (
    <div>
      {/* Interactive Tab Pills */}
      <div className="flex flex-wrap gap-2">
        {proofItems.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                isCurrent
                  ? "bg-navy text-white shadow-md dark:bg-emerald"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-emerald hover:text-emerald dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Showcase Card */}
      <div className="mt-5 grid items-center gap-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none lg:grid-cols-12 sm:p-7">
        <div className="lg:col-span-7">
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-surface dark:border-slate-800 dark:bg-darkbg">
            <Image
              src={active.image}
              alt={active.title}
              width={1200}
              height={700}
              className="aspect-[16/10] w-full object-contain transition duration-500 group-hover:scale-[1.02]"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Enlarge analytics screenshot"
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur transition hover:bg-emerald"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Zoom
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold text-emerald">
              <TrendingUp className="h-3.5 w-3.5" />
              {active.platform}
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-navy dark:text-white sm:text-2xl">
              {active.title}
            </h3>

            <div className="mt-4 rounded-2xl border border-emerald/25 bg-emerald/5 p-4">
              <div className="text-2xl font-extrabold text-emerald">
                {active.highlightMetric}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-navy dark:text-slate-200">
                {active.subMetric}
              </div>
              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Period: {active.timeframe}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {active.summary}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Result {activeIndex + 1} of {proofItems.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous result"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-navy transition hover:border-emerald hover:text-emerald dark:border-slate-700 dark:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next result"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-navy transition hover:border-emerald hover:text-emerald dark:border-slate-700 dark:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-white p-3 shadow-2xl dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white shadow hover:bg-emerald"
            >
              <X className="h-4 w-4" />
            </button>
            <Image
              src={active.image}
              alt={active.title}
              width={1400}
              height={900}
              className="max-h-[82vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
