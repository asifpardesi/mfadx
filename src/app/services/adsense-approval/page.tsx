import { ServiceLandingTemplate } from "@/components/ServiceLandingTemplate";
import { adsenseApprovalService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Google AdSense Approval & Monetization Services",
  description:
    "Fix low-value content notices, improve site architecture, and prepare your website for Google AdSense readiness and higher RPM.",
  path: "/services/adsense-approval",
  keywords: [
    "AdSense approval help",
    "fix low value content AdSense",
    "website monetization expert",
    "MFADX AdSense",
  ],
});

export default function AdsenseApprovalPage() {
  return <ServiceLandingTemplate data={adsenseApprovalService} />;
}
