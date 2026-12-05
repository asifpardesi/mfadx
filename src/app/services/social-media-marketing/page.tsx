import { ServiceLandingTemplate } from "@/components/ServiceLandingTemplate";
import { socialMediaService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Social Media Marketing, Meta Ads & Google Ads Services",
  description:
    "Social media marketing, Facebook & Instagram ads, and Google Ads campaigns by Fiaz Nawaz (MFADX) — built to bring real leads and sales.",
  path: "/services/social-media-marketing",
  keywords: [
    "social media marketing Pakistan",
    "Meta ads expert",
    "Facebook ads Bahawalpur",
    "Google Ads management",
    "MFADX",
  ],
});

export default function SocialMediaServicePage() {
  return <ServiceLandingTemplate data={socialMediaService} />;
}
