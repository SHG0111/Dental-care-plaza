import type { Metadata } from "next";
import "./globals.css";
import { SEO_DEFAULTS, CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SEO_DEFAULTS.siteUrl),
  title: {
    default: SEO_DEFAULTS.siteName,
    template: `%s | ${SEO_DEFAULTS.siteName}`,
  },
  description: CLINIC.description,
  keywords: [
    "dentist", "dental clinic", "Alexandria dentist", "dental implants Alexandria",
    "cosmetic dentistry", "teeth whitening", "emergency dentist", "family dentist",
    "Plaza Dental Care", "مركز أسنان", "إسكندرية", "طب أسنان", "تجميل أسنان",
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", locale: "en_US", url: SEO_DEFAULTS.siteUrl, siteName: SEO_DEFAULTS.siteName, title: SEO_DEFAULTS.siteName, description: CLINIC.description, images: [{ url: "/og-image.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: SEO_DEFAULTS.siteName, description: CLINIC.description, images: ["/og-image.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
