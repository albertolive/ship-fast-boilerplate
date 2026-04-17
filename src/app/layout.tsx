import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StructuredData } from "@/components/StructuredData";
import { opportunity } from "@/lib/opportunity";
import { resolveSiteUrl } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${opportunity.name} — ${opportunity.tagline}`,
    template: `%s — ${opportunity.name}`,
  },
  description: opportunity.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${opportunity.name} — ${opportunity.tagline}`,
    description: opportunity.description,
    url: siteUrl,
    siteName: opportunity.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${opportunity.name} — ${opportunity.tagline}`,
    description: opportunity.description,
    ...(opportunity.twitter ? { creator: opportunity.twitter } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ ["--accent-color" as string]: opportunity.accentColor }}
    >
      <head>
        <link rel="preconnect" href="https://api.resend.com" />
      </head>
      <body className="flex min-h-full flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
