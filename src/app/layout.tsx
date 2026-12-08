import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessSchema, personSchema } from "@/lib/schema";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "AdX Approval & SEO Expert – Fiaz Nawaz | MFADX",
    template: "%s | MFADX",
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.ownerName, url: siteConfig.url }],
  creator: siteConfig.ownerName,
  publisher: siteConfig.fullBrandName,
  verification: siteConfig.tracking.gscVerification
    ? { google: siteConfig.tracking.gscVerification }
    : undefined,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.fullBrandName,
    title: "AdX Approval & SEO Expert – Fiaz Nawaz | MFADX",
    description: siteConfig.description,
    images: [{ url: "/og-default.svg", width: 1200, height: 630, alt: "MFADX – Fiaz Nawaz" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AdX Approval & SEO Expert – Fiaz Nawaz | MFADX",
    description: siteConfig.description,
    images: ["/og-default.svg"],
  },
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('mfadx-theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { ga4Id, adsensePublisherId } = siteConfig.tracking;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={personSchema()} />
        <JsonLd data={localBusinessSchema()} />
      </head>
      <body className="flex min-h-screen flex-col bg-surface text-ink antialiased dark:bg-darkbg dark:text-slate-100">
        {ga4Id ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4Id}');`}
            </Script>
          </>
        ) : null}

        {adsensePublisherId ? (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsensePublisherId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        ) : null}

        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
