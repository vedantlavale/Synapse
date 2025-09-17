import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Synapse - Collaborative Content Sharing",
  description:
    "Discover, share, and learn with Synapse: A modern platform for collaborative content creation, powered by Next.js and secure authentication. Connect with peers and build knowledge together.",
  keywords: [
    "learning",
    "content sharing",
    "education",
    "collaboration",
    "Next.js",
    "authentication",
    "knowledge base",
  ],
  authors: [{ name: "Vedant Lavale" }],
  creator: "Synapse",
  publisher: "Synapse",
  openGraph: {
    title: "Synapse - Collaborative Learning & Content Sharing",
    description:
      "Join a community of learners and creators on Synapse. Share insights, explore topics, and grow together.",
    url: "https://synapse-sage.vercel.app",
    siteName: "Synapse",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
