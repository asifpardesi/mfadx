import { siteConfig } from "@/config/site";
import { absoluteUrl } from "./seo";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.ownerName,
    alternateName: siteConfig.brandAlias,
    jobTitle: "Digital Marketing Strategist, Entrepreneur & Google AdX / SEO Consultant",
    url: siteConfig.url,
    email: siteConfig.nap.email,
    telephone: siteConfig.nap.phone,
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.youtube,
    ],
    owns: [
      {
        "@type": "Organization",
        name: "Nawaz Motor KPT",
      },
      {
        "@type": "Organization",
        name: siteConfig.nap.name,
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.nap.streetAddress,
      addressLocality: siteConfig.nap.addressLocality,
      addressRegion: siteConfig.nap.addressRegion,
      postalCode: siteConfig.nap.postalCode,
      addressCountry: siteConfig.nap.addressCountry,
    },
    knowsAbout: [
      "Google AdX",
      "Google Ad Manager",
      "Google AdSense",
      "Search Engine Optimization",
      "Technical SEO",
      "Local SEO",
    ],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.nap.name,
    url: siteConfig.url,
    image: absoluteUrl("/og-default.svg"),
    telephone: siteConfig.nap.phone,
    email: siteConfig.nap.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.nap.streetAddress,
      addressLocality: siteConfig.nap.addressLocality,
      addressRegion: siteConfig.nap.addressRegion,
      postalCode: siteConfig.nap.postalCode,
      addressCountry: siteConfig.nap.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Khairpur Tamewali" },
      { "@type": "City", name: "Bahawalpur" },
      { "@type": "AdministrativeArea", name: "South Punjab" },
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Place", name: "Worldwide" },
    ],
    founder: {
      "@id": `${siteConfig.url}/#person`,
    },
    sameAs: [siteConfig.social.facebook, siteConfig.social.youtube],
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FaqItem[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  slug: string;
  date: string;
  updated?: string;
  coverImage?: string;
  focusKeyword?: string;
  category: string;
}) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    articleSection: post.category,
    keywords: post.focusKeyword || post.category,
    image: absoluteUrl(post.coverImage || "/og-default.svg"),
    author: {
      "@type": "Person",
      name: siteConfig.ownerName,
      url: absoluteUrl("/about"),
      sameAs: [siteConfig.social.facebook, siteConfig.social.youtube],
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.nap.name,
      url: siteConfig.url,
    },
  };
}
