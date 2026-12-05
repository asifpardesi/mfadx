import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/schema";

interface FaqAccordionProps {
  faqs: FaqItem[];
  title?: string;
}

export function FaqAccordion({ faqs, title = "Frequently Asked Questions" }: FaqAccordionProps) {
  if (!faqs.length) return null;

  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-navy dark:text-white sm:text-3xl">{title}</h2>
      <div className="mt-6 space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-emerald/50 dark:border-slate-800 dark:bg-slate-900"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy dark:text-white">
              <span>{faq.question}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-emerald transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
