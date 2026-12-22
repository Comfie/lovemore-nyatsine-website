import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lovemore Nyatsine | Strategy executive, speaker, author",
  description:
    "Turn strategy into results, without burning out the people who deliver them. Books, speaking, and coaching by Lovemore Nyatsine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
