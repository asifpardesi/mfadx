"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clapperboard,
  Facebook,
  Instagram,
  MapPin,
  Megaphone,
  MessageCircle,
  Music2,
  Search,
  Sparkles,
  Youtube,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const rotatingWords = [
  "Go Viral",
  "Rank on Google",
  "Get More Leads",
  "Earn More Revenue",
  "Stand Out",
];

const orbitIcons = [
  { Icon: Facebook, label: "Facebook", className: "bg-[#1877F2] text-white" },
  { Icon: Instagram, label: "Instagram", className: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white" },
  { Icon: Youtube, label: "YouTube", className: "bg-[#FF0000] text-white" },
  { Icon: Search, label: "Google Search", className: "bg-white text-[#4285F4]" },
  { Icon: Music2, label: "TikTok", className: "bg-black text-white" },
  { Icon: Megaphone, label: "Paid Ads", className: "bg-gold text-navy" },
];

const roles = ["Entrepreneur", "Digital Creator", "Digital Marketer"];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setWordIndex((i) => (i + 1) % rotatingWords.length),
      2400
    );
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        setTilt({
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5,
        });
      });
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const parallax = (depth: number) => ({
    transform: `translate3d(${tilt.x * depth}px, ${tilt.y * depth}px, 0)`,
    transition: "transform 0.25s ease-out",
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-white via-surface to-emerald-50/50 pb-16 pt-10 dark:from-darkbg dark:via-darkbg dark:to-navy/30 sm:pb-20 sm:pt-14"
    >
      {/* Ambient glow orbs + dotted grid */}
      <div className="pointer-events-none absolute -left-28 top-10 h-96 w-96 rounded-full bg-emerald/20 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-violet-400/15 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-gold/15 blur-3xl animate-float-slow" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(rgba(11,31,58,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Role pill */}
        <div className="flex justify-center animate-pop-in">
          <Link
            href="/about"
            className="group inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-slate-200 bg-white/90 px-4 py-1.5 text-[11px] font-medium sm:text-xs text-ink shadow-sm backdrop-blur transition hover:border-emerald dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
          >
            <span className="animate-wave text-base leading-none" aria-hidden>
              👋
            </span>
            {roles.map((role, i) => (
              <span key={role} className="flex items-center gap-2">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-emerald" />}
                <strong className="font-semibold">{role}</strong>
              </span>
            ))}
            <ArrowRight className="h-3.5 w-3.5 text-emerald transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Headline */}
        <div className="mx-auto mt-6 max-w-4xl text-center">
          <h1 className="text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-navy dark:text-white sm:text-5xl lg:text-[3.6rem]">
            Complete Digital Marketing
            <br className="hidden sm:block" /> that helps your brand
            <span className="block">
            <span className="relative inline-block [perspective:600px]">
              <span key={wordIndex} className="animate-word-in animate-gradient-text">
                {rotatingWords[wordIndex]}
              </span>
              <svg
                aria-hidden
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-gold"
              >
                <path
                  d="M2 14 C 80 4, 160 4, 298 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            I&apos;m <strong className="text-navy dark:text-white">Fiaz Nawaz</strong> — entrepreneur,
            digital creator and founder of <strong className="text-navy dark:text-white">MFADX</strong>{" "}
            &amp; <strong className="text-navy dark:text-white">Nawaz Motor KPT</strong>. Social
            media, paid ads, content, SEO and AdSense / AdX — one partner for your brand&apos;s
            entire online growth.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`${siteConfig.nap.whatsappUrl}?text=${encodeURIComponent(
                "Hello Fiaz, I visited MFADX.com and want to grow my brand with digital marketing."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="shine-sweep inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald/30 transition hover:-translate-y-0.5 hover:bg-emerald-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Let&apos;s Grow Together
            </a>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-md transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <BarChart3 className="h-4 w-4 text-gold" />
              See Real Results
            </Link>
          </div>
        </div>

        {/* Visual stage */}
        <div className="relative mx-auto mt-12 max-w-6xl lg:mt-6 lg:h-[600px]">
          {/* Connector curves (desktop) */}
          <svg
            aria-hidden
            viewBox="0 0 1200 600"
            className="pointer-events-none absolute inset-0 hidden h-full w-full text-emerald/50 lg:block"
            fill="none"
          >
            <path className="animate-dash" d="M250 150 C 380 150, 420 260, 520 300" stroke="currentColor" strokeWidth="2" />
            <path className="animate-dash" d="M250 450 C 380 450, 420 360, 520 340" stroke="currentColor" strokeWidth="2" />
            <path className="animate-dash" d="M950 150 C 820 150, 780 260, 680 300" stroke="currentColor" strokeWidth="2" />
            <path className="animate-dash" d="M950 450 C 820 450, 780 360, 680 340" stroke="currentColor" strokeWidth="2" />
          </svg>

          {/* Center portrait with orbit */}
          <div className="relative mx-auto flex h-[400px] w-[300px] items-end justify-center sm:h-[520px] sm:w-[400px] lg:absolute lg:left-1/2 lg:top-0 lg:h-[600px] lg:w-[460px] lg:-translate-x-1/2">
            {/* morphing gradient blob */}
            <div
              className="animate-blob absolute bottom-6 left-1/2 h-[78%] w-[92%] -translate-x-1/2 bg-gradient-to-br from-emerald via-teal-400 to-navy opacity-90 shadow-2xl shadow-emerald/30"
              style={parallax(-10)}
            />

            {/* orbit ring with platform icons */}
            <div className="absolute left-1/2 top-[46%] aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 [--orbit-r:165px] sm:[--orbit-r:220px] lg:[--orbit-r:253px]">
              <div className="absolute inset-0 rounded-full border border-dashed border-emerald/40 dark:border-emerald/30" />
              <div className="animate-orbit absolute inset-0">
                {orbitIcons.map(({ Icon, label, className }, i) => {
                  const angle = (360 / orbitIcons.length) * i;
                  return (
                    <div
                      key={label}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `rotate(${angle}deg) translate(var(--orbit-r)) rotate(-${angle}deg)`,
                      }}
                    >
                      <div className="animate-orbit-reverse">
                        <span
                          title={label}
                          className={`-ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-2xl shadow-lg ring-4 ring-white/70 dark:ring-slate-900/70 sm:h-12 sm:w-12 ${className}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* portrait */}
            <div
              className="relative z-10 h-[92%] w-[82%] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-4 border-white shadow-2xl dark:border-slate-800"
              style={parallax(6)}
            >
              <Image
                src="/images/fiaz-office.jpg"
                alt="Fiaz Nawaz — Entrepreneur, Digital Creator and Digital Marketer"
                fill
                priority
                sizes="(min-width: 1024px) 380px, 300px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent p-5 pt-16 text-white">
                <div className="text-lg font-extrabold">Fiaz Nawaz</div>
                <div className="text-xs text-slate-200">Founder, MFADX • Owner, Nawaz Motor KPT</div>
              </div>
            </div>

            {/* spinning stamp */}
            <div className="absolute right-0 top-10 z-20 flex h-24 w-24 items-center justify-center rounded-full bg-navy p-1 shadow-xl sm:right-2" style={parallax(14)}>
              <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
                <defs>
                  <path id="heroStampPath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                </defs>
                <text fill="#F8FAFC" fontSize="9" fontWeight="700" letterSpacing="2">
                  <textPath href="#heroStampPath">ENTREPRENEUR • CREATOR • MARKETER •</textPath>
                </text>
              </svg>
              <Sparkles className="absolute h-6 w-6 text-gold" />
            </div>

            {/* live badge */}
            <div
              className="absolute bottom-28 left-0 z-20 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-navy shadow-xl dark:bg-slate-900 dark:text-white sm:-left-4"
              style={parallax(16)}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
              </span>
              <Clapperboard className="h-4 w-4 text-red-500" />
              Creating daily
            </div>
          </div>

          {/* Floating cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:block">
            {/* Left top: Social growth */}
            <div className="lg:absolute lg:left-0 lg:top-[70px] lg:w-[250px]" style={parallax(-18)}>
              <div className="animate-float-left rounded-3xl border border-white/70 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-navy dark:text-white">Social Media Growth</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Reels • Ads • Content</div>
                  </div>
                </div>
                <div className="mt-4 flex h-14 items-end gap-1.5">
                  {[30, 45, 38, 60, 52, 78, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-violet-500 to-pink-400"
                      style={{ height: `${h}%`, animation: `barGrow 1.2s ${i * 0.12}s ease-out both` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Left bottom: Local SEO */}
            <div className="lg:absolute lg:bottom-[60px] lg:left-0 lg:w-[250px]" style={parallax(-12)}>
              <div className="animate-bob rounded-3xl border border-white/70 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none" style={{ ["--r" as string]: "-2deg" }}>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald">
                  <MapPin className="h-4 w-4" /> Google Maps / Local SEO
                </div>
                <div className="mt-2 text-3xl font-extrabold text-navy dark:text-white">14,014</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Profile actions in 4 months</div>
              </div>
            </div>

            {/* Right top: SEO */}
            <div className="lg:absolute lg:right-0 lg:top-[70px] lg:w-[250px]" style={parallax(18)}>
              <div className="animate-float-right rounded-3xl border border-white/70 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sky-500/15 px-2.5 py-1 text-[11px] font-bold text-sky-600 dark:text-sky-400">
                    SEO Growth
                  </span>
                  <span className="text-xs font-extrabold text-emerald">10x YoY</span>
                </div>
                <div className="mt-3 text-3xl font-extrabold text-navy dark:text-white">39K+</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Organic clicks in 3 months</div>
                <svg viewBox="0 0 200 50" className="mt-2 h-10 w-full" aria-hidden>
                  <path
                    d="M0 42 L25 38 L50 40 L75 30 L100 32 L125 20 L150 22 L175 10 L200 6"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    style={{ strokeDasharray: 1, strokeDashoffset: 1, animation: "drawLine 2s 0.4s ease-out forwards" }}
                  />
                </svg>
              </div>
            </div>

            {/* Right bottom: Monetization */}
            <div className="lg:absolute lg:bottom-[60px] lg:right-0 lg:w-[250px]" style={parallax(12)}>
              <div className="animate-bob rounded-3xl bg-navy p-5 text-white shadow-xl shadow-navy/25" style={{ ["--r" as string]: "2deg", animationDelay: "1s" }}>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gold">Monetization</div>
                <div className="mt-2 space-y-1.5 text-sm">
                  {["AdSense Approval", "Google AdX & GAM", "Policy-Safe Setup"].map((t) => (
                    <div key={t} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald" /> {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
