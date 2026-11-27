import type { Metadata } from "next";
import { Fraunces, Lato } from "next/font/google";
import ConsentHead from "@/components/ConsentHead";
import CookieBanner from "@/components/CookieBanner";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  title: "Bakkerij Van Mechelen: vakmanschap & traditie",
  description:
    "Bakkerij Van Mechelen is een ambachtelijke bakkerij in Schoten die sinds 2003 pistolets, brood, patisserie en vlaaien bakt voor bakkerswinkels, evenementen en instellingen.",
  openGraph: {
    type: "website",
    locale: "nl_BE",
    siteName: "Bakkerij Van Mechelen",
    title: "Bakkerij Van Mechelen: vakmanschap & traditie",
    description: "Ambachtelijke bakkerij in Schoten sinds 2003: pistolets, brood, patisserie en vlaaien voor bakkerswinkels, evenementen en instellingen.",
    images: ["/images/bakkerij-van-mechelen.jpg"],
  },
  // Niet vindbaar voor Google zolang de site niet live staat (zie next.config.ts).
  robots: process.env.ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${lato.variable} ${fraunces.variable}`}>
      <head>
        <ConsentHead />
      </head>
      <body className="antialiased">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
