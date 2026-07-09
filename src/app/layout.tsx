import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://starship-mechazilla.davidtphung.com";

export const metadata: Metadata = {
  title: "Starbase Pad — Mechazilla + Starship Technical Model",
  description:
    "Ultra-detailed technical concept of Super Heavy, Starship, Mechazilla chopsticks, OLM, and Starbase-style ground support — white studio render, public configuration cues only.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Starbase Pad — Mechazilla + Starship",
    description: "Dense part-level launch complex technical model",
    type: "website",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Starbase Pad — Mechazilla + Starship",
    description: "Dense part-level launch complex technical model",
    creator: "@davidtphung",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
