import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

// Headings: Fraunces (soft serif) · Everything else: Outfit
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "opsz"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vedhanth Magesh Babu · vedbuilds",
  description:
    "Ved builds robots, 3D models, and web apps. Sophomore at Foothill High School, Pleasanton, CA.",
};

export const viewport: Viewport = {
  themeColor: "#07040f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
