import type { Metadata } from "next";
import { Geist, Nunito } from "next/font/google";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Swescroll — Lock your apps. Learn Swedish. Earn your scroll.",
  description:
    "Swescroll locks the apps that eat your time — TikTok, Instagram, whatever you choose — behind Swedish flashcards. Every correct card earns app time. 8,400+ words, A1 to C2. iPhone only.",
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
      className={`${geistSans.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
