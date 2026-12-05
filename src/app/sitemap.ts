import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllBlogPosts, getAllCaseStudies } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services/social-media-marketing", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/content-branding", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/adx-approval", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/adsense-approval", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/seo", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/local-seo", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/seo-services-bahawalpur", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/seo-services-khairpur-tamewali", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/local-seo-south-punjab", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/seo-services-pakistan", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/seo-services-international", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/case-studies", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}` || baseUrl,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = getAllCaseStudies().map((study) => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = getAllBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated || post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...caseStudyEntries, ...blogEntries];
}
