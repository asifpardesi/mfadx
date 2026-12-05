import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

interface CtaBannerProps {
  heading?: string;
  description?: string;
  whatsappText?: string;
}

export function CtaBanner({
  heading = "Ready to Grow Your Traffic & Monetization Safely?",
  description = "Get an honest technical review of your website, AdX/AdSense readiness, or local SEO rankings directly from Fiaz Nawaz.",
  whatsappText = "Hello Fiaz, I would like to request a website audit.",
}: CtaBannerProps) {
  return (
    <section className="rounded-3xl bg-navy px-6 py-12 text-white shadow-xl sm:px-12">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <span className="inline-block rounded-full bg-emerald/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald">
            Work With MFADX
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{heading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={`${siteConfig.nap.whatsappUrl}?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-dark"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Now
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-gold-dark"
          >
            Request Audit
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
