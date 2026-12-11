import { ConsoleNotice } from "./components/layout/console-notice";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const display = Plus_Jakarta_Sans({ variable: "--font-display", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://itwadura.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "itWADURA | Websites & Software That Bring You More Customers",
  description:
    "We design and build websites, business software and automation for restaurants, salons, shops and growing businesses. Get a free quote today.",
  keywords: [
    "itWADURA",
    "Web Development",
    "Business Management Software",
    "Inventory Management",
    "Point of Sale",
    "Business Automation",
    "AI Solutions",
    "Custom Software Engineering",
  ],
  icons: {
    icon: "/brand/itwadura-mark-navy.svg",
    apple: "/itWadura-logo.png",
  },
  openGraph: {
    title: "itWADURA | Websites & Software That Bring You More Customers",
    description:
      "We design and build websites, business software and automation for restaurants, salons, shops and growing businesses.",
    type: "website",
    locale: "en_US",
    siteName: "itWADURA",
  },
  twitter: { card: "summary_large_image", title: "itWADURA | Websites & Software That Bring You More Customers" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${geistSans.variable} ${geistMono.variable} ${display.variable}`}>
      <body className="antialiased ">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "itWADURA",
              url: SITE,
              logo: `${SITE}/itWadura-logo.png`,
              sameAs: ["https://github.com/itWADURA"],
              description:
                "Web development, business management software and automation solutions.",
            }),
          }}
        />
        <ConsoleNotice />
        {children}
      </body>
    </html>
  );
}
