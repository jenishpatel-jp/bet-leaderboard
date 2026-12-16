import type { Metadata } from "next";
import { Roboto, Titillium_Web } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import { SEASONS } from "@/lib/stats/rounds";

// Sportsbet UI font
const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

// Sportsbet display font (headlines and banners only)
const titillium = Titillium_Web({
  variable: "--font-titillium",
  weight: "900",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AFL Betting Leaderboard",
  description: "AFL Betting Leader board for JP, Shawry and Shaz.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${titillium.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader years={SEASONS.map((season) => season.year)} />
        {children}
      </body>
    </html>
  );
}
