import { LocationLandingTemplate } from "@/components/LocationLandingTemplate";
import { bahawalpurLocation } from "@/data/locations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SEO Services in Bahawalpur — Local SEO & Map Pack Expert",
  description:
    "Grow your Bahawalpur business on Google Search and Google Maps with Local SEO, GBP optimization, and technical SEO by Fiaz Nawaz (MFADX).",
  path: "/seo-services-bahawalpur",
  keywords: ["SEO services Bahawalpur", "Local SEO Bahawalpur", "Google Maps Bahawalpur"],
});

export default function BahawalpurSeoPage() {
  return <LocationLandingTemplate data={bahawalpurLocation} />;
}
