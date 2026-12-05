import { ServiceLandingTemplate } from "@/components/ServiceLandingTemplate";
import { adxApprovalService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Google AdX Approval & GAM Setup Services",
  description:
    "Policy-safe Google AdX approval guidance, MCM partner readiness, and Google Ad Manager setup by Fiaz Nawaz (MFADX).",
  path: "/services/adx-approval",
  keywords: [
    "Google AdX approval",
    "Google Ad Manager setup",
    "MCM AdX readiness",
    "Fiaz Nawaz AdX expert",
  ],
});

export default function AdxApprovalPage() {
  return <ServiceLandingTemplate data={adxApprovalService} />;
}
