# MFADX.com — Fiaz Nawaz Portfolio & Blog

Personal portfolio, service landing pages, and MDX blog for **MFADX – Fiaz Nawaz** (Khairpur Tamewali, District Bahawalpur, Punjab, Pakistan), built with **Next.js (App Router, TypeScript, Tailwind CSS)** for Node.js production hosting.

---

## Tech Stack

- **Framework:** Next.js (App Router, SSG + SSR)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`)
- **Fonts:** `Poppins` (headings) + `Inter` (body) self-hosted via `next/font/local` (`src/app/fonts/`)
- **Blog & Case Studies:** Local MDX/Markdown files parsed via `gray-matter` + `@mdx-js/mdx`

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Configuration (`src/config/site.ts` & `.env.local`)

Copy `.env.example` to `.env.local` and fill in your tracking IDs:

```env
NEXT_PUBLIC_SITE_URL=https://mfadx.com
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GSC_VERIFICATION=your-google-site-verification-token
NEXT_PUBLIC_ADSENSE_PUB_ID=ca-pub-XXXXXXXXXXXXXXXX
```

### Demo Content Flag

To hide all sample case studies and sample testimonials once you add real client work, set:

```ts
// src/config/site.ts
export const SHOW_DEMO_CONTENT = false;
```

All demo files in `content/case-studies/` and `content/testimonials/` contain `demo: true` in their frontmatter.

---

## How to Publish a New Blog Post

1. **Create an MDX file** inside `content/blog/`, for example:
   `content/blog/adsense-low-value-content-fix.mdx`

2. **Add a cover image** (optional, WebP/PNG/SVG recommended) in `public/images/blog/` and reference it in `coverImage`.

3. **Include the frontmatter block** at the top of your `.mdx` file:

```mdx
---
title: "Your Post Title"
description: "Clear 140–160 character meta description for search results."
slug: "your-post-slug"
date: "2026-12-10"
updated: "2026-12-10"
category: "AdSense" # One of: AdX | AdSense | SEO | Local SEO | Blogging
tags:
  - Google AdSense
  - Monetization
coverImage: "/images/blog/adx-approval-2026.svg"
focusKeyword: "your focus keyword"
relatedServiceHref: "/services/adsense-approval"
faqs:
  - question: "Common reader question?"
    answer: "Clear, helpful answer (also outputs FAQPage JSON-LD automatically)."
---

Write your article here using standard Markdown headings (`##` and `###`).
The Table of Contents, reading time, author box, share buttons, related posts,
BlogPosting schema, and sitemap.xml entry are generated automatically.
```

4. **Preview locally** with `npm run dev` at `http://localhost:3000/blog/your-post-slug`.

5. **Rebuild & restart** on your Node.js server (`npm run build` then restart PM2 / Node app) so static routes and `sitemap.xml` include the new article.

---

## Production Build & Node.js Deployment

```bash
npm run build
npm run start
```

See the deployment checklist in your handoff notes for PM2, cPanel/DirectAdmin/Hostinger Node.js App Manager, Google Search Console sitemap submission, and Google Business Profile verification.
