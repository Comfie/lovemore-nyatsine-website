import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Script from "next/script";
import { Assistant } from "./assistant/Assistant";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

// Google Analytics (visitor stats).
const GA_ID = "G-YXQJRVRRXG";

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
      <body suppressHydrationWarning>
        {children}
        {/* Off until ASSISTANT_ON is set to yes in Vercel and the site is deployed again. */}
        {process.env.ASSISTANT_ON === "yes" && <Assistant />}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
