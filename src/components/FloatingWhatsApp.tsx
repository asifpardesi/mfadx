import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={`${siteConfig.nap.whatsappUrl}?text=${encodeURIComponent(
        "Hello Fiaz, I would like to discuss AdX / SEO services."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Fiaz Nawaz"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald/30 transition hover:scale-105 hover:bg-emerald-dark focus:outline-none focus:ring-2 focus:ring-emerald focus:ring-offset-2 dark:focus:ring-offset-darkbg"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
