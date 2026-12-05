import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { SHOW_DEMO_CONTENT } from "@/config/site";
import type { FaqItem } from "./schema";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export type BlogCategory =
  | "AdX"
  | "AdSense"
  | "SEO"
  | "Local SEO"
  | "Social Media"
  | "Personal Branding"
  | "Blogging";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPost {
  title: string;
  description: string;
  slug: string;
  date: string;
  updated?: string;
  category: BlogCategory;
  tags: string[];
  coverImage: string;
  faqs: FaqItem[];
  focusKeyword: string;
  relatedServiceHref?: string;
  readingTimeMinutes: number;
  headings: TocHeading[];
  content: string;
}

export interface CaseStudyMetric {
  label: string;
  before: string;
  after: string;
  change: string;
}

export interface CaseStudyChartPoint {
  label: string;
  beforeValue: number;
  afterValue: number;
  unit?: string;
}

export interface CaseStudy {
  title: string;
  slug: string;
  summary: string;
  clientLabel: string;
  category: string;
  location: string;
  timeframe: string;
  demo: boolean;
  metrics: CaseStudyMetric[];
  chartData: CaseStudyChartPoint[];
  highlights: string[];
  serviceHref: string;
  coverImage?: string;
  proofImages: string[];
  order: number;
  content: string;
}

export interface Testimonial {
  id: string;
  clientLabel: string;
  role: string;
  location: string;
  service: string;
  quote: string;
  demo: boolean;
  order: number;
}

function readFilesInDir(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => path.join(dirPath, file));
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  let inCodeFence = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const rawText = match[2].replace(/#+\s*$/, "").trim();
    const baseSlug = slugifyHeading(rawText);
    const seen = counts.get(baseSlug) || 0;
    counts.set(baseSlug, seen + 1);
    const id = seen === 0 ? baseSlug : `${baseSlug}-${seen}`;

    headings.push({ id, text: rawText, level });
  }

  return headings;
}

export function estimateReadingTime(text: string): number {
  const words = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getAllBlogPosts(): BlogPost[] {
  const files = readFilesInDir(path.join(CONTENT_ROOT, "blog"));
  const posts = files.map((filePath) => {
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const fallbackSlug = path.basename(filePath).replace(/\.(mdx|md)$/, "");

    return {
      title: String(data.title || ""),
      description: String(data.description || ""),
      slug: String(data.slug || fallbackSlug),
      date: String(data.date || "2026-01-01"),
      updated: data.updated ? String(data.updated) : undefined,
      category: (data.category || "SEO") as BlogCategory,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      coverImage: String(data.coverImage || "/og-default.svg"),
      faqs: Array.isArray(data.faqs) ? (data.faqs as FaqItem[]) : [],
      focusKeyword: String(data.focusKeyword || ""),
      relatedServiceHref: data.relatedServiceHref
        ? String(data.relatedServiceHref)
        : undefined,
      readingTimeMinutes: estimateReadingTime(content),
      headings: extractHeadings(content),
      content,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  return getAllBlogPosts().find((post) => post.slug === slug) || null;
}

export function getRelatedBlogPosts(current: BlogPost, limit = 3): BlogPost[] {
  return getAllBlogPosts()
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => {
      const aScore =
        (a.category === current.category ? 3 : 0) +
        a.tags.filter((t) => current.tags.includes(t)).length;
      const bScore =
        (b.category === current.category ? 3 : 0) +
        b.tags.filter((t) => current.tags.includes(t)).length;
      return bScore - aScore;
    })
    .slice(0, limit);
}

export function getAllCaseStudies(): CaseStudy[] {
  const files = readFilesInDir(path.join(CONTENT_ROOT, "case-studies"));
  const items: CaseStudy[] = files.map((filePath) => {
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const fallbackSlug = path.basename(filePath).replace(/\.(mdx|md)$/, "");

    return {
      title: String(data.title || ""),
      slug: String(data.slug || fallbackSlug),
      summary: String(data.summary || ""),
      clientLabel: String(data.clientLabel || "Sample Client"),
      category: String(data.category || "SEO"),
      location: String(data.location || "Global"),
      timeframe: String(data.timeframe || "90 Days"),
      demo: Boolean(data.demo),
      metrics: Array.isArray(data.metrics) ? (data.metrics as CaseStudyMetric[]) : [],
      chartData: Array.isArray(data.chartData)
        ? (data.chartData as CaseStudyChartPoint[])
        : [],
      highlights: Array.isArray(data.highlights) ? data.highlights.map(String) : [],
      serviceHref: String(data.serviceHref || "/services/seo"),
      coverImage: data.coverImage ? String(data.coverImage) : undefined,
      proofImages: Array.isArray(data.proofImages) ? data.proofImages.map(String) : [],
      order: typeof data.order === "number" ? data.order : 99,
      content,
    };
  });

  return items
    .filter((item) => (SHOW_DEMO_CONTENT ? true : !item.demo))
    .sort((a, b) => a.order - b.order);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  return getAllCaseStudies().find((item) => item.slug === slug) || null;
}

export function getAllTestimonials(): Testimonial[] {
  const files = readFilesInDir(path.join(CONTENT_ROOT, "testimonials"));
  const items: Testimonial[] = files.map((filePath) => {
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const id = path.basename(filePath).replace(/\.(mdx|md)$/, "");

    return {
      id,
      clientLabel: String(data.clientLabel || "Sample Client"),
      role: String(data.role || "Publisher"),
      location: String(data.location || "Global"),
      service: String(data.service || "SEO"),
      quote: String(data.quote || content.trim()),
      demo: Boolean(data.demo),
      order: typeof data.order === "number" ? data.order : 99,
    };
  });

  return items
    .filter((item) => (SHOW_DEMO_CONTENT ? true : !item.demo))
    .sort((a, b) => a.order - b.order);
}
