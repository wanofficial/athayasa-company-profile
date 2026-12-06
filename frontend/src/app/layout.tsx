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
    default: "PT Atha Yasa Mandiri | Perawatan Forklift Batam",
    template: "%s | PT Atha Yasa Mandiri",
  },
  description:
    "Layanan perawatan, perbaikan, penggantian suku cadang, dan rental forklift PT Atha Yasa Mandiri di Batam.",
  applicationName: "PT Atha Yasa Mandiri",
  authors: [{ name: "PT Atha Yasa Mandiri" }],
  creator: "PT Atha Yasa Mandiri",
  publisher: "PT Atha Yasa Mandiri",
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
    siteName: "PT Atha Yasa Mandiri",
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
