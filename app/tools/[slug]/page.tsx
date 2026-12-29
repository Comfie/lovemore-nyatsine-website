import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "../../JsonLd";
import { author, siteUrl } from "../../site";
import { BookTool } from "../BookTool";
import { bookOf, toolBySlug, tools } from "../tools";
import "../../savings-book/savings-book.css";
import "../kit/tools.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  tools.map((tool) => ({ slug: tool.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = toolBySlug((await params).slug);
  if (!tool) return {};
  const title = `${tool.name}: ${tool.question}`;
  const description = `${tool.card} Free, with no sign-up. From the book ${bookOf(tool).title} by Lovemore Nyatsine.`;
  return {
    title: `${title} | Lovemore Nyatsine`,
    description,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      type: "website",
      url: `/tools/${tool.slug}`,
      siteName: "Lovemore Nyatsine",
      title,
      description,
      images: [
        {
          url: "/books/mbegu/series-share-2.png",
          width: 1200,
          height: 630,
          alt: "The five covers of The Mbegu Series",
        },
      ],
    },
  };
}

export default async function ToolPage({ params }: Props) {
  const tool = toolBySlug((await params).slug);
  if (!tool) notFound();
  const book = bookOf(tool);
  return (
    <main className="site-shell">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.name,
          url: `${siteUrl}/tools/${tool.slug}`,
          description: tool.card,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          author: { "@id": author["@id"], "@type": "Person", name: author.name },
        }}
      />
      <header className="topbar savings-topbar">
        <div className="container topbar-inner">
          <a href="/" className="brand-mark">
            Lovemore Nyatsine
          </a>
          <a href="/tools" className="text-link">
            All tools
          </a>
        </div>
      </header>
      <BookTool slug={tool.slug} />
      <footer className="savings-footer">
        <div className="container">
          <p>
            © 2026 Lovemore Nyatsine. From the book {book.title}.{" "}
            <a href="/privacy#tools">Privacy</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
