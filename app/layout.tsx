import type { Metadata, Viewport } from "next";
import { Newsreader, Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Mohammad Syied Bin Salim — Full-Stack Software Engineer | Multi-Tenant SaaS, ERP & AI",
  description:
    "Portfolio of Mohammad Syied Bin Salim — Full-Stack Software Engineer with 3+ years building multi-tenant SaaS ERP platforms, EdTech systems, and AI-enabled web & mobile applications.",
  keywords: [
    "Mohammad Syied Bin Salim",
    "Syied Bin Salim",
    "Full-Stack Software Engineer",
    "Remote Software Engineer",
    "Multi-Tenant SaaS",
    "Oikik ERP",
    "Prayogik LMS",
    "LearnStratum",
    "Shalik",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Node.js",
    "Chattogram Bangladesh",
  ],
  authors: [{ name: "Mohammad Syied Bin Salim" }],
  openGraph: {
    title:
      "Mohammad Syied Bin Salim — Full-Stack Software Engineer | Multi-Tenant SaaS & AI",
    description:
      "Engineering multi-tenant SaaS ERP platforms, EdTech systems, and applied AI applications with React, Next.js, TypeScript, and PostgreSQL.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F9F8F4",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${geistSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#F9F8F4] text-[#1C1C1A] font-sans antialiased selection:bg-[#2B4C7E]/15 selection:text-[#1C1C1A] relative min-h-screen overflow-x-hidden">
        {/* Skip to Main Content for Keyboard & Screen Reader Users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#1C1C1A] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F9F8F4]"
        >
          Skip to main content
        </a>

        {/* Minimalist Kyoto Washi Navigation */}
        <Navbar />

        {/* Main Content Viewport */}
        <main id="main-content" tabIndex={-1} className="relative z-10 flex flex-col focus:outline-none">
          {children}
        </main>

        {/* Quiet Editorial Footer */}
        <Footer />
      </body>
    </html>
  );
}
