"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [service, setService] = useState("Google AdX Approval & GAM Setup");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, websiteUrl, service, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your inquiry has been received. For faster replies, you can also ping me on WhatsApp."
      );
      setName("");
      setEmail("");
      setWebsiteUrl("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to submit right now. Please message directly via WhatsApp or email info@mfadx.com."
      );
    }
  }

  const whatsappPrefill = `${siteConfig.nap.whatsappUrl}?text=${encodeURIComponent(
    `Hello Fiaz, my name is ${name || "..."}. Service: ${service}. Website: ${
      websiteUrl || "N/A"
    }. ${message}`
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
    >
      <h2 className="text-xl font-bold text-navy dark:text-white">Send an Inquiry</h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Share your website URL and goals. I review every inquiry personally.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Bilal Ahmed"
            className="w-full rounded-xl border border-slate-300 bg-surface px-4 py-2.5 text-sm text-ink outline-none transition focus:border-emerald dark:border-slate-700 dark:bg-darkbg dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 bg-surface px-4 py-2.5 text-sm text-ink outline-none transition focus:border-emerald dark:border-slate-700 dark:bg-darkbg dark:text-white"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-url"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
          >
            Website URL
          </label>
          <input
            id="contact-url"
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://yoursite.com"
            className="w-full rounded-xl border border-slate-300 bg-surface px-4 py-2.5 text-sm text-ink outline-none transition focus:border-emerald dark:border-slate-700 dark:bg-darkbg dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
          >
            Service Needed *
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-surface px-4 py-2.5 text-sm text-ink outline-none transition focus:border-emerald dark:border-slate-700 dark:bg-darkbg dark:text-white"
          >
            <option>Google AdX Approval & GAM Setup</option>
            <option>AdSense Approval & Monetization</option>
            <option>SEO (On-Page, Technical & Off-Page)</option>
            <option>Local SEO & Google Business Profile</option>
            <option>General Audit / Consultation</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
        >
          Project Details *
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your current traffic, rejection notices, or target cities..."
          className="w-full rounded-xl border border-slate-300 bg-surface px-4 py-2.5 text-sm text-ink outline-none transition focus:border-emerald dark:border-slate-700 dark:bg-darkbg dark:text-white"
        />
      </div>

      {status === "success" && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald/40 bg-emerald/10 p-3.5 text-sm text-emerald-dark dark:text-emerald">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3.5 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300">
          {feedback}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-light disabled:opacity-60 dark:bg-emerald dark:hover:bg-emerald-dark"
        >
          <Send className="h-4 w-4" />
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
        <a
          href={whatsappPrefill}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-emerald bg-emerald/10 px-5 py-3 text-sm font-semibold text-emerald-dark transition hover:bg-emerald hover:text-white dark:text-emerald"
        >
          <MessageCircle className="h-4 w-4" />
          Send via WhatsApp
        </a>
      </div>
    </form>
  );
}
