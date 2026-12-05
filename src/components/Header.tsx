"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      {/* Top Utility Bar (Desktop) */}
      <div className="hidden border-b border-slate-800 bg-navy text-xs text-slate-200 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.nap.phoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-emerald"
            >
              <Phone className="h-3.5 w-3.5 text-emerald" />
              {siteConfig.nap.phone}
            </a>
            <a
              href={siteConfig.nap.emailHref}
              className="inline-flex items-center gap-1.5 transition hover:text-emerald"
            >
              <Mail className="h-3.5 w-3.5 text-emerald" />
              {siteConfig.nap.email}
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              {siteConfig.nap.displayAddress}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium transition hover:text-emerald"
            >
              Facebook
            </a>
            <a
              href={siteConfig.nap.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-emerald/20 px-2.5 py-0.5 font-semibold text-emerald transition hover:bg-emerald hover:text-white"
            >
              WhatsApp Live
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <div className="border-b border-slate-200/80 bg-white/85 backdrop-blur-lg dark:border-slate-800/80 dark:bg-darkbg/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 transition hover:opacity-90" aria-label="MFADX Home">
            <Logo />
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-surface/80 px-2 py-1 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 md:flex"
            aria-label="Primary navigation"
          >
            <Link
              href="/"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink transition hover:bg-white hover:text-emerald hover:shadow-xs dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink transition hover:bg-white hover:text-emerald hover:shadow-xs dark:text-slate-200 dark:hover:bg-slate-800"
            >
              About
            </Link>

            <div className="group relative">
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-ink transition hover:bg-white hover:text-emerald dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Services <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full w-[36rem] pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
                  {siteConfig.serviceLinks.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block rounded-xl px-3 py-2.5 transition hover:bg-emerald/10 dark:hover:bg-slate-800"
                    >
                      <div className="text-sm font-semibold text-navy dark:text-white">
                        {service.shortTitle}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {service.summary}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="group relative">
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-ink transition hover:bg-white hover:text-emerald dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Locations <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full w-64 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
                  {siteConfig.locationLinks.map((loc) => (
                    <Link
                      key={loc.href}
                      href={loc.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-navy transition hover:bg-emerald/10 hover:text-emerald dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {loc.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/case-studies"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink transition hover:bg-white hover:text-emerald hover:shadow-xs dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Case Studies
            </Link>
            <Link
              href="/blog"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink transition hover:bg-white hover:text-emerald hover:shadow-xs dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink transition hover:bg-white hover:text-emerald hover:shadow-xs dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden rounded-full bg-emerald px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald/25 transition hover:-translate-y-0.5 hover:bg-emerald-dark sm:inline-flex"
            >
              Free Audit
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-navy dark:border-slate-800 dark:text-white md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl dark:border-slate-800 dark:bg-darkbg md:hidden">
          <div className="space-y-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-navy dark:text-white"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-navy dark:text-white"
            >
              About
            </Link>
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Services
              </p>
              <div className="space-y-1.5 pl-2">
                {siteConfig.serviceLinks.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm text-slate-700 dark:text-slate-300"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Service Areas
              </p>
              <div className="space-y-1.5 pl-2">
                {siteConfig.locationLinks.map((loc) => (
                  <Link
                    key={loc.href}
                    href={loc.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm text-slate-700 dark:text-slate-300"
                  >
                    {loc.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/case-studies"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-navy dark:text-white"
            >
              Case Studies
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-navy dark:text-white"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl bg-gold px-4 py-2.5 text-center text-sm font-semibold text-navy"
            >
              Contact / Request Audit
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
