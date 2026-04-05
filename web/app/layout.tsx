import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Base.dev ownership verification — must match dashboard app id */
const DEFAULT_BASE_APP_ID = "69d2538924f9e4259fec460a";

function siteUrlForMetadata(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

const siteUrl = siteUrlForMetadata();
const baseAppId = process.env.NEXT_PUBLIC_BASE_APP_ID ?? DEFAULT_BASE_APP_ID;

export const metadata: Metadata = {
  title: "The Room Series — Neon Chamber",
  description: "Cyberpunk puzzle chambers on Base. Swipe to unlock, check in daily.",
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/app-icon.jpg",
    apple: "/app-icon.jpg",
  },
  openGraph: {
    title: "The Room Series — Neon Chamber",
    description: "Cyberpunk puzzle chambers on Base.",
    url: siteUrl,
    images: [{ url: "/app-thumbnail.jpg", width: 1200, height: 628 }],
  },
  other: {
    "base:app_id": baseAppId,
  },
};

export const viewport: Viewport = {
  themeColor: "#07070d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
