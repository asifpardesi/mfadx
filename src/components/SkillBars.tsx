"use client";

import { useEffect, useRef, useState } from "react";

interface SkillBarItem {
  label: string;
  percent: number;
}

const defaultSkills: SkillBarItem[] = [
  { label: "Social Media Marketing & Paid Ads", percent: 93 },
  { label: "Content Creation & Personal Branding", percent: 95 },
  { label: "SEO & Local SEO (Google Maps)", percent: 94 },
  { label: "AdSense & Google AdX Monetization", percent: 95 },
];

export function SkillBars({ skills = defaultSkills }: { skills?: SkillBarItem[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-4">
      {skills.map((skill) => (
        <div key={skill.label}>
          <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-navy dark:text-slate-100">
            <span>{skill.label}</span>
            <span className="text-emerald">{skill.percent}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-navy via-emerald to-emerald transition-all duration-1000 ease-out dark:from-emerald-dark dark:to-emerald"
              style={{ width: active ? `${skill.percent}%` : "0%" }}
            >
              <span className="absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-white bg-gold shadow dark:border-darkbg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
