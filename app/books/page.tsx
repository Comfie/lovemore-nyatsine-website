import type { Metadata } from "next";
import Image from "next/image";
import { SeriesTeaser } from "../mbegu-series/SeriesTeaser";

const title = "Books by Lovemore Nyatsine";
const description =
  "All the books by Lovemore Nyatsine, on business, leadership, influence, faith and the long run, with links to buy each one.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/books" },
  openGraph: {
    type: "website",
    url: "/books",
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

const featuredBook = {
  title: "The Room Before the Room",
  slug: "the-room-before-the-room",
  note: "Building influence before you need it.",
  description:
    "Every decision about you passes through two rooms. You are invited to one of them. This short, practical book helps you prepare for the other.",
  paperback: "https://www.amazon.com/dp/B0HMX3YXLW",
  ebook: "https://books2read.com/u/zpDynL",
};

const moreBooks = [
  {
    title: "In the Eye of the Storm",
    slug: "eye-of-the-storm",
    href: "https://www.amazon.com/dp/B0H1ZQHM7B",
    cta: "Buy the paperback",
  },
  {
    title: "Hunt Like a Buffalo Hunter",
    slug: "hunt-like-a-buffalo-hunter",
    href: "https://www.amazon.com/dp/B0GYMVDH9L",
    cta: "Buy the paperback",
  },
  {
    title: "Mantles & Titles",
    slug: "mantles-and-titles",
    href: "https://books2read.com/u/dK5aX5",
    cta: "Get the e-book",
  },
  {
    title: "Between Two Oceans",
    slug: "between-two-oceans",
    href: "https://books2read.com/u/jKr7ND",
    cta: "Get the e-book",
  },
  {
    title: "Rise Like an Eagle",
    slug: "rise-like-an-eagle",
    href: "https://books2read.com/u/neZPNe",
    cta: "Get the e-book",
  },
  {
    title: "Seeds of Greatness",
    slug: "seeds-of-greatness",
    href: "https://books2read.com/u/7kMBVj",
    cta: "Get the e-book",
  },
  {
    title: "Drawn Out",
    slug: "drawn-out",
    href: "https://books2read.com/u/K90qx5",
    cta: "Get the e-book",
  },
  {
    title: "Becoming, Deliberately",
    slug: "becoming-deliberately",
    href: "https://books2read.com/u/7kMPdR",
    cta: "Get the e-book",
  },
  {
    title: "MaHotDogs",
    slug: "mahotdogs",
    href: "https://books2read.com/u/6Qyqk0",
    cta: "Get the e-book",
  },
  {
    title: "Dagga Boy",
    slug: "dagga-boy",
    href: "https://www.amazon.com/dp/B0GYJLFNLV",
    cta: "Buy the paperback",
  },
];

function BookGrid({ books }: { books: typeof moreBooks }) {
  return (
    <ul className="more-books">
      {books.map((book) => (
        <li key={book.slug}>
          <a href={book.href} target="_blank" rel="noreferrer">
            <span className="more-books-cover">
              <Image
                src={`/books/${book.slug}.jpg`}
                alt=""
                fill
                sizes="(max-width: 767px) 50vw, 20vw"
              />
            </span>
            <strong>{book.title}</strong>
            <span className="text-link">{book.cta}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function BooksPage() {
  return (
    <main className="site-shell">
      <div className="container stories-page papers-page books-page">
        <div className="story-top">
          <a href="/" className="brand-mark">
            Lovemore Nyatsine
          </a>
          <a href="/" className="text-link">
            Back to the website
          </a>
        </div>
        <div className="section-heading">
          <h1>My books</h1>
        </div>

        <SeriesTeaser />

        <div className="featured-book">
          <div className="featured-book-cover">
            <Image
              src={`/books/${featuredBook.slug}.jpg`}
              alt={`Front cover of ${featuredBook.title} by Lovemore Nyatsine`}
              fill
              sizes="(max-width: 767px) 70vw, 380px"
            />
          </div>
          <div className="section-heading">
            <span className="eyebrow">Leadership and influence</span>
            <h2>{featuredBook.title}</h2>
            <p className="featured-book-note">{featuredBook.note}</p>
            <p>{featuredBook.description}</p>
            <div className="book-card-links">
              <a
                href={featuredBook.paperback}
                className="button button-primary"
                target="_blank"
                rel="noreferrer"
              >
                Buy the paperback
              </a>
              <a
                href={featuredBook.ebook}
                className="text-link"
                target="_blank"
                rel="noreferrer"
              >
                Get the e-book
              </a>
            </div>
          </div>
        </div>

        <section>
          <h2>More books</h2>
          <BookGrid books={moreBooks} />
        </section>
      </div>
    </main>
  );
}
