import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { site } from "@/config/site";
import { AnalyticsListener } from "@/components/analytics/analytics-listener";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;
const gaId = process.env.NEXT_PUBLIC_GA4_ID;
const gscToken = process.env.NEXT_PUBLIC_GSC_TOKEN;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.seo.title} | ${site.shortName}`, template: `%s | ${site.shortName}` },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  ...(gscToken ? { verification: { google: gscToken } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#f4f3ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh">
        {/* Sin JS el contenido nunca queda oculto detrás de una animación de entrada */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
        <AnalyticsListener />
      </body>
      {gaId && process.env.NODE_ENV === "production" ? <GoogleAnalytics gaId={gaId} /> : null}
    </html>
  );
}
