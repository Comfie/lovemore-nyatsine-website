import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactEmail } from "../../ContactEmail";
import { JsonLd } from "../../JsonLd";
import { author, siteUrl } from "../../site";
import { CiteBox } from "../CiteBox";
import { papers, paperDate, paperUrl } from "../papers";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return papers.map((paper) => ({ slug: paper.slug }));
}

async function findPaper(params: Props["params"]) {
  const { slug } = await params;
  return papers.find((paper) => paper.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const paper = await findPaper(params);
  const url = `/white-papers/${paper.slug}`;
  return {
    title: `${paper.searchTitle} | Lovemore Nyatsine`,
    description: paper.description,
    keywords: paper.topics,
    authors: [{ name: author.name, url: siteUrl }],
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "article",
      url,
      siteName: "Lovemore Nyatsine",
      title: paper.title,
      description: paper.description,
      publishedTime: paper.date,
      authors: [siteUrl],
      tags: paper.topics,
      images: [
        {
          url: `/white-papers/${paper.slug}-share.png`,
          width: 1200,
          height: 630,
          alt: paper.title,
        },
      ],
    },
    // What Google Scholar reads.
    other: {
      citation_title: `${paper.title}: ${paper.subtitle}`,
      citation_author: "Nyatsine, Lovemore",
      citation_publication_date: paper.date.replaceAll("-", "/"),
      citation_technical_report_institution: "Katalytic",
      citation_technical_report_number: String(paper.number),
      citation_pdf_url: `${siteUrl}/white-papers/${paper.pdf}`,
    },
  };
}

export default async function PaperPage({ params }: Props) {
  const paper = await findPaper(params);
  const url = paperUrl(paper);
  const pdf = `/white-papers/${paper.pdf}`;

  return (
    <main className="site-shell">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Report",
              name: `${paper.title}: ${paper.subtitle}`,
              headline: paper.title,
              description: paper.description,
              reportNumber: `White Paper ${paper.number}`,
              image: `${siteUrl}/white-papers/${paper.slug}-share.png`,
              datePublished: paper.date,
              author,
              publisher: { "@type": "Organization", name: "Katalytic" },
              keywords: paper.topics,
              inLanguage: "en",
              isAccessibleForFree: true,
              numberOfPages: paper.pages,
              mainEntityOfPage: url,
              encoding: {
                "@type": "MediaObject",
                encodingFormat: "application/pdf",
                contentUrl: `${siteUrl}${pdf}`,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "White papers",
                  item: `${siteUrl}/white-papers`,
                },
                { "@type": "ListItem", position: 3, name: paper.title, item: url },
              ],
            },
          ],
        }}
      />
      <article className="container stories-page paper">
        <div className="story-top">
          <a href="/" className="brand-mark">
            Lovemore Nyatsine
          </a>
          <a href="/white-papers" className="text-link">
            All white papers
          </a>
        </div>

        <header className="paper-head">
          <div>
            <p className="paper-small">
              White paper {paper.number},{" "}
              <time dateTime={paper.date}>{paperDate(paper)}</time>
            </p>
            <h1>{paper.title}</h1>
            <p className="paper-subtitle">{paper.subtitle}</p>
            <p className="paper-small">
              By Lovemore Nyatsine
              {paper.pages && `, ${paper.pages} pages`}
              {paper.minutes && `, about ${paper.minutes} minutes to read`}
            </p>
            <a href={pdf} className="button button-primary" target="_blank">
              Download the paper (PDF, free)
            </a>
          </div>
          <a href={pdf} className="paper-cover" target="_blank" tabIndex={-1} aria-hidden="true">
            <Image
              src={`/white-papers/${paper.slug}-cover.png`}
              alt=""
              width={840}
              height={1188}
              priority
              sizes="(max-width: 767px) 60vw, 300px"
            />
          </a>
        </header>

        <div className="paper-columns">
          <section>
            <h2>Summary</h2>
            {paper.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
          <section>
            <h2>What you will find</h2>
            <ul className="paper-findings">
              {paper.findings.map((finding) => (
                <li key={finding}>{finding}</li>
              ))}
            </ul>
          </section>
        </div>

        <figure className="paper-exhibit">
          <h2>{paper.exhibit.title}</h2>
          {/* A phone gets a taller drawing, so its words stay readable. */}
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={`/white-papers/${paper.slug}-exhibit-phone.png`}
            />
            <img
              src={`/white-papers/${paper.slug}-exhibit.png`}
              alt={paper.exhibit.alt}
              width={paper.exhibit.width}
              height={paper.exhibit.height}
              loading="lazy"
            />
          </picture>
          <figcaption>{paper.exhibit.source}</figcaption>
        </figure>

        <section className="paper-talk">
          <div>
            <h2>{paper.offerTitle ?? "Try the check on one project"}</h2>
            <p>{paper.offer}</p>
          </div>
          <ContactEmail />
        </section>

        <div className="paper-columns">
          <section>
            <h2>How to cite this paper</h2>
            <CiteBox paper={paper} />
          </section>
          <section>
            <h2>Before you rely on it</h2>
            <p>{paper.notes}</p>
          </section>
        </div>

        <ul className="story-topics" aria-label="Topics">
          {paper.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </article>
    </main>
  );
}
