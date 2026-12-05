import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Fiaz Nawaz (MFADX) — AdX & SEO Inquiries",
  description:
    "Contact MFADX – Fiaz Nawaz in Khairpur Tamewali, Bahawalpur via form, WhatsApp (+92 300 7278444), or email (info@mfadx.com).",
  path: "/contact",
  keywords: ["contact Fiaz Nawaz", "MFADX WhatsApp", "SEO consultant Bahawalpur contact"],
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} darkSurface />
          <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
            Contact {siteConfig.fullBrandName}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Have a question about Google AdX readiness, AdSense rejections, technical SEO, or
            Local SEO? Send your site URL or reach out directly on WhatsApp.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-navy dark:text-white">
                Direct Contact & NAP Details
              </h2>
              <address className="mt-4 space-y-4 text-sm not-italic text-slate-700 dark:text-slate-300">
                <p className="font-bold text-navy dark:text-white">{siteConfig.nap.name}</p>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald" />
                  <span>{siteConfig.nap.displayAddress}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-emerald" />
                  <a href={siteConfig.nap.phoneHref} className="hover:text-emerald">
                    {siteConfig.nap.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-emerald" />
                  <a href={siteConfig.nap.emailHref} className="hover:text-emerald">
                    {siteConfig.nap.email}
                  </a>
                </p>
              </address>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={siteConfig.nap.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Chat
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-emerald dark:border-slate-700 dark:text-white"
                >
                  Facebook
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-emerald dark:border-slate-700 dark:text-white"
                >
                  YouTube
                </a>
                <a
                  href={siteConfig.social.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-emerald dark:border-slate-700 dark:text-white"
                >
                  Upwork
                </a>
                <a
                  href={siteConfig.social.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-emerald dark:border-slate-700 dark:text-white"
                >
                  Fiverr
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 px-5 py-3 dark:border-slate-800">
                <h2 className="text-sm font-bold text-navy dark:text-white">
                  Location Map — Khairpur Tamewali, Bahawalpur
                </h2>
              </div>
              <iframe
                title="Map of Khairpur Tamewali, District Bahawalpur, Punjab, Pakistan"
                src="https://www.google.com/maps?q=Khairpur+Tamewali,+Bahawalpur,+Punjab,+Pakistan&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
