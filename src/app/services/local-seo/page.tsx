import { ServiceLandingTemplate } from "@/components/ServiceLandingTemplate";
import { localSeoService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Local SEO & Google Business Profile Services",
  description:
    "Rank higher in Google Map Pack results with Google Business Profile optimization, NAP citation cleanup, and LocalBusiness schema.",
  path: "/services/local-seo",
  keywords: [
    "Local SEO services",
    "Google Business Profile optimization",
    "Google Maps ranking",
    "MFADX Local SEO",
  ],
});

export default function LocalSeoServicePage() {
  return <ServiceLandingTemplate data={localSeoService} />;
}
