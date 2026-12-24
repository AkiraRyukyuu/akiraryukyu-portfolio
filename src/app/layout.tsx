import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://akiraryukyu.vercel.app"),
  title: "Ryukyuu (@AkiraRyukyu) · Crypto Creator & Indie Builder",
  description:
    "Portfolio of Ryukyuu, a crypto and Web3 creator on X with 66K+ followers and an indie builder behind VeilDrop and Gecko Sentinel. Campaign content, explainers, product videos and onchain tools.",
  icons: { icon: "/icon.png" },
  openGraph: {
    title: "Ryukyuu · Crypto Creator & Indie Builder",
    description: "Campaign content, explainers, product videos and onchain tools. If it ain't hype, I don't tweet it.",
    url: "https://akiraryukyu.vercel.app",
    siteName: "Ryukyuu",
    images: ["/og.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@AkiraRyukyu",
    title: "Ryukyuu · Crypto Creator & Indie Builder",
    description: "Campaign content, explainers, product videos and onchain tools.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = { themeColor: "#05060a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
