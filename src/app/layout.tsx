import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Nav from "./components/site/nav";
import Effects from "./components/site/effects";

const sans = Bricolage_Grotesque({ variable: "--font-sans", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  title: "Sumeet Goenka | Websites & Web Apps for Growing Businesses",
  description:
    "Sumeet Goenka builds fast, modern websites, e-commerce stores and custom web apps with PHP, Laravel, React and AI integrations.",
  openGraph: {
    title: "Sumeet Goenka | Websites & Web Apps",
    description: "Fast, modern websites and web apps for growing businesses.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.className} ${sans.variable} ${serif.variable}`}>
        <Effects />
        <Nav />
        {children}
      </body>
    </html>
  );
}
