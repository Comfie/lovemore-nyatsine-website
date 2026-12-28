import type { Metadata } from "next";
import Image from "next/image";
import { ContactEmail } from "../ContactEmail";
import { JsonLd } from "../JsonLd";
import { author, siteUrl } from "../site";
import {
  amazonSeries,
  coverSrc,
  seriesBooks,
  type Edition,
  type SeriesBook,
} from "./books";

const title = "The Mbegu Series: five business books by Lovemore Nyatsine";
const description =
  "Five practical business books on strategy, AI, change, leadership and getting plans done. Rooted in Africa, with tools to use on Monday.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mbegu-series" },
  openGraph: {
    type: "website",
    url: "/mbegu-series",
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
  twitter: { card: "summary_large_image" },
};

const page = `${siteUrl}/mbegu-series`;

const editions = (
  book: SeriesBook,
): { name: Edition; format: string; href: string }[] => [
  { name: "Kindle", format: "EBook", href: book.kindle },
  { name: "Paperback", format: "Paperback", href: book.paperback },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BookSeries",
  "@id": page,
  url: page,
  name: "The Mbegu Series",
  description,
  inLanguage: "en",
  author,
  ...(amazonSeries ? { sameAs: amazonSeries } : {}),
  hasPart: seriesBooks.map((book, index) => ({
    "@type": "Book",
    "@id": `${page}#${book.slug}`,
    url: `${page}#${book.slug}`,
    position: index + 1,
    name: `${book.title}: ${book.subtitle}`,
    description: book.text,
    image: `${siteUrl}${coverSrc(book)}`,
    inLanguage: "en",
    author: { "@id": author["@id"] },
    // Only editions that are on sale are listed for search engines.
    workExample: editions(book)
      .filter((edition) => edition.href)
      .map((edition) => ({
        "@type": "Book",
        bookFormat: `https://schema.org/${edition.format}`,
        url: edition.href,
        ...(edition.format === "Paperback" && book.isbn
          ? { isbn: book.isbn }
          : {}),
      })),
  })),
};

const sameInEveryBook = [
  {
    title: "The answer comes first",
    text: "Each chapter opens with its answer, in a few lines. Read only that if you are in a hurry.",
  },
  {
    title: "Real cases, public sources",
    text: "Many come from African businesses, because hard ground teaches quickly. The sources are listed at the back.",
  },
  {
    title: "Something to do on Monday",
    text: "Each chapter has a tool for your own team, and ends with a short list of things to do.",
  },
];

function BuyLinks({ book }: { book: SeriesBook }) {
  const live = editions(book).filter((edition) => edition.href);
  const waiting = editions(book).filter((edition) => !edition.href);
  const out = waiting.filter(({ name }) => book.published.includes(name));
  const coming = waiting.filter(({ name }) => !book.published.includes(name));

  return (
    <div className="series-buy">
      {live.map((edition) => (
        <a
          key={edition.name}
          href={edition.href}
          className="button button-primary"
          target="_blank"
          rel="noreferrer"
          aria-label={`Buy ${book.title} on Amazon, ${edition.name} edition`}
        >
          {edition.name} on Amazon
        </a>
      ))}
      {out.length > 0 && (
        <span className="series-soon">
          {out.length === 2
            ? "Out now on Amazon, on Kindle and in paperback"
            : `${out[0].name} also out on Amazon`}
        </span>
      )}
      {coming.length > 0 && (
        <span className="series-soon">
          {coming.length === 2 ? "Kindle and paperback" : coming[0].name} coming
          soon
        </span>
      )}
    </div>
  );
}

export default function MbeguSeriesPage() {
  return (
    <main className="site-shell">
      <JsonLd data={structuredData} />
      <div className="container stories-page papers-page series-page">
        <div className="story-top">
          <a href="/" className="brand-mark">
            Lovemore Nyatsine
          </a>
          <a href="/books" className="text-link">
            All my books
          </a>
        </div>

        <div className="section-heading">
          <span className="eyebrow">Books for business</span>
          <h1>The Mbegu Series</h1>
          <p className="paper-intro">
            Five practical books for anyone who has to make a business work.
            Mbegu is the Swahili word for seed. In Shona it is mbeu. Each book
            gives you a few working ideas to plant in a real meeting on a Monday
            morning.
          </p>
          {amazonSeries && (
            <a
              href={amazonSeries}
              className="button button-primary series-amazon"
              target="_blank"
              rel="noreferrer"
            >
              See the whole series on Amazon
            </a>
          )}
        </div>

        <section className="series-choose">
          <h2>Which question is yours?</h2>
          <ol className="series-questions">
            {seriesBooks.map((book) => (
              <li key={book.slug}>
                <a href={`#${book.slug}`}>
                  <Image
                    src={coverSrc(book)}
                    alt=""
                    width={800}
                    height={1200}
                    sizes="(max-width: 767px) 24vw, 210px"
                    priority
                  />
                  <span>
                    <strong>{book.question}</strong>
                    <span>
                      Book {book.number}, {book.title}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="series-start">
            <strong>Not sure? Start with Book One.</strong> It looks at
            everything that your business stands on. Then go to the question
            that worries you most.
          </p>
        </section>

        <div className="series-books">
          {seriesBooks.map((book) => (
            <section key={book.slug} id={book.slug} className="series-book">
              <Image
                src={coverSrc(book)}
                alt={`Front cover of ${book.title} by Lovemore Nyatsine`}
                width={800}
                height={1200}
                sizes="(max-width: 767px) 60vw, 260px"
              />
              <div>
                <p className="series-number">Book {book.number}</p>
                <h2>{book.title}</h2>
                <p className="series-subtitle">{book.subtitle}</p>
                <p>{book.text}</p>
                <p className="series-tool">
                  <strong>{book.toolName}</strong>
                  {book.toolText}
                </p>
                <BuyLinks book={book} />
              </div>
            </section>
          ))}
        </div>

        <section>
          <h2>The same in every book</h2>
          <ul className="paper-standards">
            {sameInEveryBook.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="paper-talk">
          <div>
            <h2>Working on one of these questions?</h2>
            <p>
              Through my practice, Katalytic, I help you grow your business and
              turn plans into results.
            </p>
          </div>
          <ContactEmail />
        </section>
      </div>
    </main>
  );
}
