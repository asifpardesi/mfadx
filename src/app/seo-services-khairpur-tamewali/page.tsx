import { LocationLandingTemplate } from "@/components/LocationLandingTemplate";
import { khairpurTamewaliLocation } from "@/data/locations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SEO Services in Khairpur Tamewali — Fiaz Nawaz (MFADX)",
  description:
    "Local SEO, Google Business Profile setup, and AdSense/AdX consulting directly in Khairpur Tamewali, District Bahawalpur.",
  path: "/seo-services-khairpur-tamewali",
  keywords: [
    "SEO services Khairpur Tamewali",
    "Fiaz Nawaz Khairpur Tamewali",
    "Google Maps Khairpur Tamewali",
  ],
});

export default function KhairpurTamewaliSeoPage() {
  return <LocationLandingTemplate data={khairpurTamewaliLocation} />;
}
