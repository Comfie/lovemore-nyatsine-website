import type { Metadata } from "next";
import { stories } from "./stories";
import { StoryList } from "./StoryList";

const title = "Leadership stories by Lovemore Nyatsine";
const description =
  "Real stories from work, faith and the road, each with a lesson you can use. Written by Lovemore Nyatsine, executive, author and speaker.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/stories" },
  openGraph: {
    type: "website",
    url: "/stories",
    siteName: "Lovemore Nyatsine",
    title,
    description,
    images: [
      {
        url: `/stories/${stories[0].slug}-share.jpg`,
        width: 1200,
        height: 630,
        alt: stories[0].alt,
      },
    ],
  },
};

export default function StoriesPage() {
  return (
    <main className="site-shell">
      <div className="container stories-page">
        <a href="/" className="brand-mark">
          Lovemore Nyatsine
        </a>
        <div className="section-heading">
          <h1>Real stories, and what they taught me</h1>
        </div>
        <StoryList stories={stories} />
        <a href="/" className="text-link">
          Back to the website
        </a>
      </div>
    </main>
  );
}
