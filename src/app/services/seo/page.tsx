import { ServiceLandingTemplate } from "@/components/ServiceLandingTemplate";
import { seoService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technical, On-Page & Off-Page SEO Services",
  description:
    "Comprehensive technical SEO, content architecture, structured data, and ethical off-page SEO services by Fiaz Nawaz (MFADX).",
  path: "/services/seo",
  keywords: [
    "SEO services",
    "technical SEO consultant",
    "on-page SEO",
    "MFADX SEO",
  ],
});

export default function SeoServicePage() {
  return <ServiceLandingTemplate data={seoService} />;
}
