import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { opportunity } from "@/lib/opportunity";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) {
    return explicit.startsWith("http") ? explicit : `https://${explicit}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${opportunity.name} — ${opportunity.tagline}`,
    template: `%s — ${opportunity.name}`,
  },
  description: opportunity.description,
  openGraph: {
    title: `${opportunity.name} — ${opportunity.tagline}`,
    description: opportunity.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${opportunity.name} — ${opportunity.tagline}`,
    description: opportunity.description,
    ...(opportunity.twitter ? { creator: opportunity.twitter } : {}),
  },
  robots: { index: true, follow: true },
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
      <body className="flex min-h-full flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
        {children}
      </body>
    </html>
  );
}
