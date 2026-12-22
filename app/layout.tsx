import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL("https://lovemorenyatsine.com"),
  title: "Lovemore Nyatsine | Strategy and transformation executive, author, speaker",
  description:
    "Turn strategy into results, without burning out the people who deliver them. Books, speaking, coaching, and consulting by Lovemore Nyatsine.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Lovemore Nyatsine",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
