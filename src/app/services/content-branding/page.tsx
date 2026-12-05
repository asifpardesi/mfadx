import { ServiceLandingTemplate } from "@/components/ServiceLandingTemplate";
import { contentBrandingService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Content Creation & Personal Branding Services",
  description:
    "Short-form video strategy, scripts and personal branding for entrepreneurs and businesses by digital creator Fiaz Nawaz (MFADX).",
  path: "/services/content-branding",
  keywords: [
    "personal branding Pakistan",
    "content creation strategy",
    "digital creator",
    "reels strategy",
    "Fiaz Nawaz",
  ],
});

export default function ContentBrandingServicePage() {
  return <ServiceLandingTemplate data={contentBrandingService} />;
}
