import { LocationLandingTemplate } from "@/components/LocationLandingTemplate";
import { pakistanLocation } from "@/data/locations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SEO & AdX Consulting Services in Pakistan",
  description:
    "National technical SEO, Local SEO, and Google AdX/AdSense monetization services for businesses and publishers across Pakistan.",
  path: "/seo-services-pakistan",
  keywords: [
    "SEO services Pakistan",
    "AdX expert Pakistan",
    "technical SEO consultant Pakistan",
  ],
});

export default function PakistanSeoPage() {
  return <LocationLandingTemplate data={pakistanLocation} />;
}
