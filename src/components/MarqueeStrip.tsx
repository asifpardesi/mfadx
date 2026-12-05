import { Sparkles } from "lucide-react";

const items = [
  "Social Media Marketing",
  "Meta & Google Ads",
  "Content Creation",
  "Personal Branding",
  "SEO & Local SEO",
  "Google Business Profile",
  "AdSense & Google AdX",
  "Entrepreneur • Digital Creator",
];

export function MarqueeStrip() {
  return (
    <div
      aria-label="Core specialties"
      className="relative overflow-hidden border-y border-emerald/20 bg-navy py-3.5 text-white"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...items, ...items].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-100 sm:text-sm">
              {label}
            </span>
            <Sparkles className="h-3.5 w-3.5 text-emerald" />
          </div>
        ))}
      </div>
    </div>
  );
}
