import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Assistant } from "../assistant/Assistant";
import { LABEL, NAME } from "../assistant/shared";

// Zano's own page, for links from social media. Not there until ASSISTANT_ON is yes.
const title = `Ask ${NAME}, ${LABEL}`;
const description =
  "Find the right book, get one useful idea, or ask about speaking, coaching and consulting. An AI answers, at any hour.";

export const metadata: Metadata = {
  title: `${title} | Lovemore Nyatsine`,
  description,
  alternates: { canonical: "/zano" },
  openGraph: {
    type: "website",
    url: "/zano",
    siteName: "Lovemore Nyatsine",
    title,
    description,
    images: [
      {
        url: "/zano/share.jpg",
        width: 1200,
        height: 630,
        alt: "Ask Zano, Lovemore's AI assistant, beside a gold seed sprouting out of a speech bubble",
      },
    ],
  },
};

export default function ZanoPage() {
  if (process.env.ASSISTANT_ON !== "yes") notFound();
  return (
    <main className="ask-place">
      <a href="/" className="brand-mark">
        Lovemore Nyatsine
      </a>
      <h1 className="sr-only">{title}</h1>
      <Assistant page />
    </main>
  );
}
