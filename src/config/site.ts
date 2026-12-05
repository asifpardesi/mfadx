export const SHOW_DEMO_CONTENT = true;

export const siteConfig = {
  name: "MFADX",
  fullBrandName: "MFADX – Fiaz Nawaz",
  brandAlias: "Mahar Fiaz Nawaz",
  ownerName: "Fiaz Nawaz",
  tagline: "Entrepreneur, Digital Creator & Full-Service Digital Marketer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mfadx.com",
  description:
    "Fiaz Nawaz (MFADX) — Entrepreneur, Digital Creator, Owner of Nawaz Motor KPT, and full-service Digital Marketer helping brands worldwide with social media marketing, Meta & Google Ads, content & personal branding, SEO, Local SEO, and AdSense / Google AdX monetization.",
  experienceYears: "4+",
  nap: {
    name: "MFADX – Fiaz Nawaz",
    streetAddress: "Khairpur Tamewali",
    addressLocality: "Bahawalpur",
    addressRegion: "Punjab",
    postalCode: "63300",
    addressCountry: "PK",
    displayAddress: "Khairpur Tamewali, District Bahawalpur, Punjab, Pakistan",
    phone: "+92 300 7278444",
    phoneHref: "tel:+923007278444",
    whatsappUrl: "https://wa.me/923007278444",
    email: "info@mfadx.com",
    emailHref: "mailto:info@mfadx.com",
  },
  social: {
    facebook: "https://www.facebook.com/maharfiaznawazofficial",
    /** Replace with your YouTube channel URL */
    youtube: "https://www.youtube.com/@mfadx",
    /** Replace with your Upwork profile URL */
    upwork: "https://www.upwork.com",
    /** Replace with your Fiverr profile URL */
    fiverr: "https://www.fiverr.com",
  },
  ownedBusinesses: [
    {
      name: "MFADX",
      role: "Founder — AdX, AdSense & SEO Consulting",
      location: "Khairpur Tamewali & Worldwide",
    },
    {
      name: "Nawaz Motor KPT",
      role: "Owner",
      location: "Khairpur Tamewali, Bahawalpur",
    },
  ],
  areaServed: [
    "Khairpur Tamewali",
    "Bahawalpur",
    "South Punjab",
    "Pakistan",
    "United States",
    "United Kingdom",
    "United Arab Emirates",
    "Europe",
    "Worldwide",
  ],
  geo: {
    latitude: 29.5806,
    longitude: 72.2381,
  },
  tracking: {
    /** Replace with your GA4 Measurement ID, e.g. G-XXXXXXXXXX */
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
    /** Replace with your Google Search Console verification token */
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
    /** Replace with your Google AdSense Publisher ID, e.g. ca-pub-XXXXXXXXXXXXXXXX */
    adsensePublisherId: process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || "",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services/social-media-marketing" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  serviceLinks: [
    {
      title: "Social Media Marketing & Paid Ads",
      shortTitle: "Social Media & Ads",
      href: "/services/social-media-marketing",
      summary:
        "Facebook, Instagram, TikTok & YouTube growth plus Meta and Google Ads campaigns built for leads and sales.",
    },
    {
      title: "Content Creation & Personal Branding",
      shortTitle: "Content & Branding",
      href: "/services/content-branding",
      summary:
        "Reels, scripts, hooks and a personal brand strategy from a working digital creator.",
    },
    {
      title: "Google AdX Approval & GAM Setup",
      shortTitle: "Google AdX Approval",
      href: "/services/adx-approval",
      summary:
        "Policy-compliant site preparation, MCM partner readiness, and Google Ad Manager setup for publishers.",
    },
    {
      title: "AdSense Approval & Monetization",
      shortTitle: "AdSense & Monetization",
      href: "/services/adsense-approval",
      summary:
        "Content quality audits, policy compliance fixes, and ad layout optimization for sustainable revenue.",
    },
    {
      title: "SEO (On-Page, Technical & Off-Page)",
      shortTitle: "Search Engine Optimization",
      href: "/services/seo",
      summary:
        "Technical audits, Core Web Vitals, content architecture, and white-hat authority building.",
    },
    {
      title: "Local SEO & Google Business Profile",
      shortTitle: "Local SEO",
      href: "/services/local-seo",
      summary:
        "Google Business Profile optimization, local citations, and map-pack visibility for regional businesses.",
    },
  ],
  locationLinks: [
    { label: "SEO Services in Bahawalpur", href: "/seo-services-bahawalpur" },
    { label: "SEO Services in Khairpur Tamewali", href: "/seo-services-khairpur-tamewali" },
    { label: "Local SEO South Punjab", href: "/local-seo-south-punjab" },
    { label: "SEO Services Pakistan", href: "/seo-services-pakistan" },
    { label: "International SEO Services", href: "/seo-services-international" },
  ],
} as const;
