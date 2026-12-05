import { LocationLandingTemplate } from "@/components/LocationLandingTemplate";
import { southPunjabLocation } from "@/data/locations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Local SEO Services in South Punjab — Multi-City Search Growth",
  description:
    "Regional Local SEO across Bahawalpur, Multan, Rahim Yar Khan, Lodhran, and South Punjab by Fiaz Nawaz (MFADX).",
  path: "/local-seo-south-punjab",
  keywords: [
    "Local SEO South Punjab",
    "SEO expert South Punjab",
    "Bahawalpur Multan Local SEO",
  ],
});

export default function SouthPunjabLocalSeoPage() {
  return <LocationLandingTemplate data={southPunjabLocation} />;
}
