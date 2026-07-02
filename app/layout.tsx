import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Engineer — DNA Evolution",
  description:
    "A futuristic portfolio: watch data evolve into intelligence. Computer Vision • Machine Learning • Automation.",
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "Computer Vision",
    "Portfolio",
  ],
};

export const viewport: Viewport = {
  themeColor: "#02040a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body className="font-display bg-void text-[#e8f6ff] antialiased">
        {children}
      </body>
    </html>
  );
}
