import type { Metadata } from "next";
import { SavingsBookTeaser } from "../savings-book/Teaser";

const title = "Free tools by Lovemore Nyatsine";
const description =
  "Free tools for leaders by Lovemore Nyatsine. Start with the reputation savings book: twelve short questions and a 90-day plan.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools" },
  openGraph: {
    type: "website",
    url: "/tools",
    siteName: "Lovemore Nyatsine",
    title,
    description,
    images: [
      {
        url: "/savings-book/share.jpg",
        width: 1200,
        height: 630,
        alt: "The Reputation Savings Book",
      },
    ],
  },
};

// To add a tool: give it a page of its own, then add its section below.
export default function ToolsPage() {
  return (
    <main className="site-shell">
      <div className="container stories-page papers-page tools-top">
        <div className="story-top">
          <a href="/" className="brand-mark">
            Lovemore Nyatsine
          </a>
          <a href="/" className="text-link">
            Back to the website
          </a>
        </div>
        <div className="section-heading">
          <h1>Tools</h1>
          <p className="paper-intro">
            Short, free tools that you can use on your own.
          </p>
        </div>
      </div>
      <SavingsBookTeaser />
    </main>
  );
}
