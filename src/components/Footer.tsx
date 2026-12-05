import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy text-slate-200 dark:border-slate-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" aria-label="MFADX Home" className="inline-block">
            <Logo inverted />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {siteConfig.brandAlias} ({siteConfig.name}) — Owner of Nawaz Motor KPT, with{" "}
            {siteConfig.experienceYears} years of experience helping publishers and businesses
            with Google AdX readiness, AdSense monetization, technical SEO, and Local SEO.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald hover:text-emerald"
            >
              Facebook
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald hover:text-emerald"
            >
              YouTube
            </a>
            <a
              href={siteConfig.social.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald hover:text-emerald"
            >
              Upwork
            </a>
            <a
              href={siteConfig.social.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald hover:text-emerald"
            >
              Fiverr
            </a>
            <a
              href={siteConfig.nap.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald hover:text-emerald"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {siteConfig.serviceLinks.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="text-slate-300 transition hover:text-emerald"
                >
                  {service.shortTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/case-studies" className="text-slate-300 transition hover:text-emerald">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-slate-300 transition hover:text-emerald">
                Blog & Guides
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Service Areas
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {siteConfig.locationLinks.map((loc) => (
              <li key={loc.href}>
                <Link href={loc.href} className="text-slate-300 transition hover:text-emerald">
                  {loc.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Business Details
          </h3>
          <address className="mt-4 space-y-3 text-sm not-italic text-slate-300">
            <p className="font-semibold text-white">{siteConfig.nap.name}</p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
              <span>{siteConfig.nap.displayAddress}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-emerald" />
              <a href={siteConfig.nap.phoneHref} className="hover:text-emerald">
                {siteConfig.nap.phone}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-emerald" />
              <a href={siteConfig.nap.emailHref} className="hover:text-emerald">
                {siteConfig.nap.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.nap.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-emerald">
              About
            </Link>
            <Link href="/contact" className="hover:text-emerald">
              Contact
            </Link>
            <Link href="/sitemap.xml" className="hover:text-emerald">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
