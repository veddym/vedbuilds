import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

// Headings: Fraunces (soft serif) · Everything else: Outfit
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "opsz"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

const title = "Vedhanth Magesh Babu · vedbuilds";
const description =
  "Ved builds robots, 3D models, and web apps. Sophomore at Foothill High School, Pleasanton, CA.";

// The site's real address once it's on Vercel (Vercel fills this in); localhost while building
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3001";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Vedhanth Magesh Babu" }],
  // How the link looks when shared (LinkedIn, iMessage, Discord…); the picture is app/opengraph-image.tsx
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "vedbuilds",
    title,
    description,
    firstName: "Vedhanth",
    lastName: "Magesh Babu",
    username: "veddym",
  },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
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
