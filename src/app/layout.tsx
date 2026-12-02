import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { agent } from "@/data/agent";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://john-jackson-realty-demo.vercel.app"),
  title: {
    default: "John Jackson Realty | El Dorado Hills, Folsom & Sacramento",
    template: "%s | John Jackson Realty",
  },
  description:
    "Premium real estate representation for El Dorado Hills, Folsom, and greater Sacramento. Property search, community guides, relocation resources, and concierge guidance.",
  keywords: [
    "El Dorado Hills real estate",
    "Folsom homes for sale",
    "Sacramento realtor",
    "Bay Area to Sacramento relocation",
    "John Jackson Realty",
  ],
  openGraph: {
    title: "John Jackson Realty",
    description: agent.shortBio,
    locale: "en_US",
    type: "website",
    siteName: "John Jackson Realty",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${cormorant.variable} antialiased`}>
        <a href="#main-content" className="sr-only">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
