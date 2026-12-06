import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";

import { AppProviders } from "@/components/providers/AppProviders";
import { getPublicSiteUrl } from "@/lib/website-articles";


export const metadata: Metadata = {
  metadataBase: new URL(getPublicSiteUrl()),
  title: {
    default: "PT ATHA YASA MANDIRI | Perawatan Forklift Batam",
    template: "%s | PT ATHA YASA MANDIRI",
  },
  description:
    "Layanan perawatan, perbaikan, penggantian suku cadang, dan rental forklift PT ATHA YASA MANDIRI di Batam.",
  applicationName: "PT ATHA YASA MANDIRI",
  authors: [{ name: "PT ATHA YASA MANDIRI" }],
  creator: "PT ATHA YASA MANDIRI",
  publisher: "PT ATHA YASA MANDIRI",
  category: "Automotive repair",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "PT ATHA YASA MANDIRI",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#080D18] font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
