import { LocationLandingTemplate } from "@/components/LocationLandingTemplate";
import { internationalLocation } from "@/data/locations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "International SEO & Google AdX Consultant — USA, UK, UAE, EU",
  description:
    "Remote technical SEO, Local SEO, and Google AdX/GAM consulting for publishers and businesses in the USA, UK, UAE, Europe, and worldwide.",
  path: "/seo-services-international",
  keywords: [
    "international SEO consultant",
    "remote Google AdX expert",
    "technical SEO USA UK UAE",
  ],
});

export default function InternationalSeoPage() {
  return <LocationLandingTemplate data={internationalLocation} />;
}
