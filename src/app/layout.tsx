import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MULTI — AI Media Universe",
  description:
    "MULTI is a future AI media universe for digital worlds, expert formats and intelligent content systems. Coming soon.",
  keywords: [
    "AI media",
    "digital universe",
    "AI shows",
    "expert formats",
    "creator systems",
    "synthetic media",
    "multilingual AI",
    "automation labs",
  ],
  openGraph: {
    title: "MULTI — AI Media Universe",
    description:
      "A future AI media universe for digital worlds, expert formats and intelligent content systems.",
    siteName: "MULTI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MULTI — AI Media Universe",
    description:
      "A future AI media universe for digital worlds, expert formats and intelligent content systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-white">{children}</body>
    </html>
  );
}
