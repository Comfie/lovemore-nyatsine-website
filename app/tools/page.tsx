import type { Metadata } from "next";
import { cardsHtml, savingsCard, toolCard } from "./kit/engine";
import "./kit/tools.css";
import { bookOf, tools } from "./tools";

const title = "Free tools by Lovemore Nyatsine";
const description =
  "Short, free self-checks for leaders by Lovemore Nyatsine, from the books: the Load Map, the Ten-Minute Readiness Check and the Reputation Savings Book.";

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

const cards = {
  __html: cardsHtml([
    ...tools.map((tool) =>
      toolCard(tool, bookOf(tool).title, `/tools/${tool.slug}`),
    ),
    savingsCard("/savings-book"),
  ]),
};

export default function ToolsPage() {
  return (
    <main className="site-shell">
      <div className="container stories-page papers-page">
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
        <div className="tools-list" dangerouslySetInnerHTML={cards} />
      </div>
    </main>
  );
}
