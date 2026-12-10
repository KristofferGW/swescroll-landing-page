import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// The app's one display face: Fraunces, cut soft (SOFT 100, WONK 0), the
// same static instances the iOS and Android apps ship (OFL — see
// fonts/OFL-Fraunces.txt), so a headline here is set in the face the
// Swedish word is set in. The browser
// gets the woff2 pair; the .ttf next to it is for the generated images,
// which Satori reads (lib/og-font.ts).
const fraunces = localFont({
  variable: "--font-fraunces",
  display: "swap",
  src: [
    {
      path: "../fonts/Fraunces-SoftSemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    { path: "../fonts/Fraunces-SoftBold.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Swescroll — Lock your apps. Learn Swedish. Earn your scroll.",
  description:
    "Swescroll locks the apps that eat your time — TikTok, Instagram, whatever you choose — behind Swedish flashcards. Every correct card earns app time. 8,400+ words, A1 to C2. iPhone and Android.",
  openGraph: {
    title: "Swescroll — Lock your apps. Learn Swedish. Earn your scroll.",
    description:
      "You were going to scroll anyway. Now it pays in Swedish. Every correct flashcard earns time in the apps you locked.",
    url: SITE_URL,
    siteName: "Swescroll",
    type: "website",
  },
  // Pinterest domain verification. Rendered as
  // <meta name="p:domain_verify" content="..."/> in <head>.
  verification: {
    other: { "p:domain_verify": "93056970ed4018f2d15eb9134cb2eef2" },
  },
  twitter: {
    card: "summary_large_image",
    title: "Swescroll — Lock your apps. Learn Swedish. Earn your scroll.",
    description:
      "You were going to scroll anyway. Now it pays in Swedish. Every correct flashcard earns time in the apps you locked.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Next 16 no longer suspends smooth scrolling on route changes by itself.
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
