import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "../../JsonLd";
import { author, siteUrl } from "../../site";
import { stories, storyDate } from "../stories";

// Turns **bold** and [words](link) in a story's text into real bold and links.
function formatText(text: string) {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, index) => {
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) {
      return (
        <a
          key={index}
          href={link[2]}
          className="story-link"
          target="_blank"
          rel="noreferrer"
        >
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

async function findStory(params: Props["params"]) {
  const { slug } = await params;
  return stories.find((story) => story.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await findStory(params);
  const url = `/stories/${story.slug}`;
  return {
    title: `${story.searchTitle} | Lovemore Nyatsine`,
    description: story.description,
    keywords: story.topics,
    authors: [{ name: author.name, url: siteUrl }],
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "article",
      url,
      siteName: "Lovemore Nyatsine",
      title: story.title,
      description: story.description,
      publishedTime: story.date,
      authors: [siteUrl],
      tags: story.topics,
      images: [
        {
          url: `/stories/${story.slug}-share.jpg`,
          width: 1200,
          height: 630,
          alt: story.alt,
        },
      ],
    },
  };
}

export default async function StoryPage({ params }: Props) {
  const story = await findStory(params);
  const url = `${siteUrl}/stories/${story.slug}`;
  const [lead, ...rest] = story.body;

  return (
    <main className="site-shell simple-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: story.title,
              description: story.description,
              image: [
                `${siteUrl}/stories/${story.slug}.jpg`,
                `${siteUrl}/stories/${story.slug}-share.jpg`,
              ],
              datePublished: story.date,
              author,
              keywords: story.topics,
              inLanguage: "en",
              mainEntityOfPage: url,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: siteUrl,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Stories",
                  item: `${siteUrl}/stories`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: story.title,
                  item: url,
                },
              ],
            },
          ],
        }}
      />
      <article className="container simple-page-inner story">
        <div className="story-top">
          <a href="/" className="brand-mark">
            Lovemore Nyatsine
          </a>
          <a href="/stories" className="text-link">
            All stories
          </a>
        </div>
        <h1>{story.title}</h1>
        <p className="story-byline">
          By Lovemore Nyatsine,{" "}
          <time dateTime={story.date}>{storyDate(story)}</time>
        </p>
        <Image
          src={`/stories/${story.slug}.jpg`}
          alt={story.alt}
          width={story.width}
          height={story.height}
          priority
          sizes="(max-width: 767px) 100vw, 640px"
          className="story-photo"
        />
        <p className="story-lead">{formatText(lead)}</p>
        {rest.map((paragraph) => (
          <p key={paragraph}>{formatText(paragraph)}</p>
        ))}
        {story.linkedin && (
          <a
            href={story.linkedin}
            className="button button-primary"
            target="_blank"
            rel="noreferrer"
          >
            Join the conversation on LinkedIn
          </a>
        )}
        <ul className="story-topics" aria-label="Topics">
          {story.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
        <div className="book-card-links">
          <a href="/stories" className="text-link">
            More stories
          </a>
          <a href="/#books" className="text-link">
            See the books
          </a>
          <a href="/#contact" className="text-link">
            Invite me to speak
          </a>
        </div>
      </article>
    </main>
  );
}
