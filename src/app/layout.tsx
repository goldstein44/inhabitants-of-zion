import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/data/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "arial"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.organisationName} | Empowering Widows, Women & Children`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Inhabitants of Zion Charitable Foundation empowers widows, women and children through financial support, education, skills development and compassionate interventions in Lagos, Nigeria.",
  keywords: [
    "charitable foundation Lagos",
    "widow empowerment Nigeria",
    "women empowerment Ajah",
    "support for widows",
    "children education support Lagos",
    "Inhabitants of Zion",
    "charity organisation Nigeria",
  ],
  authors: [{ name: siteConfig.organisationName }],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.website,
    siteName: siteConfig.organisationName,
    title: siteConfig.organisationName,
    description:
      "Empowering widows, women and children through support, education and skills development in Lagos, Nigeria.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream-100 text-gray-900 antialiased">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}