import Image from "next/image";
import { ContactEmail } from "./ContactEmail";
import { JsonLd } from "./JsonLd";
import { SeriesTeaser } from "./mbegu-series/SeriesTeaser";
import { NewsletterForm } from "./NewsletterForm";
import { PhotoCarousel } from "./PhotoCarousel";
import { SavingsBookTeaser } from "./savings-book/Teaser";
import { author } from "./site";
import { stories } from "./stories/stories";
import { StoryList } from "./stories/StoryList";
import { PaperList } from "./white-papers/PaperList";
import { papers } from "./white-papers/papers";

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

const paths = [
  {
    title: "Learn something practical",
    text: "Honest books on building influence, leading in a crisis, and finishing what you start.",
    cta: "Read the books",
    href: "#books",
    image: "/photos/path-books.jpg",
    alt: "Lovemore Nyatsine at a desk beside a painting of a buffalo",
  },
  {
    title: "Inspire my team",
    text: "Talks and workshops that leave people ready to act, on leadership, change, and AI.",
    cta: "Book me to speak",
    href: "#contact",
    image: "/photos/path-speaking.jpg",
    alt: "Lovemore Nyatsine on stage, reading from a tablet",
  },
  {
    title: "Find my purpose",
    text: "One-to-one coaching to find meaning, choose your direction, and move forward.",
    cta: "Coach with me",
    href: "#contact",
    image: "/photos/path-coaching.jpg",
    alt: "Lovemore Nyatsine smiling in an office, arms folded",
  },
  {
    title: "Solve a business problem",
    text: "Through my practice, Katalytic, I help you grow your business and turn plans into results.",
    cta: "Work with me",
    href: "#contact",
    image: "/photos/life-conference.jpg",
    alt: "Lovemore Nyatsine in a blue jacket at a conference, arms folded",
  },
];

const proof = [
  { value: "20+", label: "years in telecoms, consulting, mining, and non-profits" },
  { value: "6", label: "African countries" },
  { value: "2026", label: "Wellness C-Suite Leader of the Year (Platinum)" },
  { value: "2024", label: "Leadership Coach of the Year" },
];

const photos = [
  {
    src: "/photos/life-podium.jpg",
    alt: "Lovemore Nyatsine speaking at a podium",
    width: 1100,
    height: 907,
  },
  {
    src: "/photos/life-sunrise.jpg",
    alt: "Lovemore Nyatsine hiking above a lake at sunrise",
    width: 1000,
    height: 1333,
  },
  {
    src: "/photos/life-jump.jpg",
    alt: "Lovemore Nyatsine jumping for joy during a road run",
    width: 1300,
    height: 867,
    credit: "Serve Impact",
  },
  {
    src: "/photos/life-tuxedo.jpg",
    alt: "Lovemore Nyatsine on stage in a black tuxedo, holding a microphone",
    width: 1000,
    height: 1199,
  },
  {
    src: "/photos/life-road.jpg",
    alt: "Lovemore Nyatsine smiling on a morning run",
    width: 1100,
    height: 766,
  },
  {
    src: "/photos/life-mountain.jpg",
    alt: "Lovemore Nyatsine on a mountain in running gear",
    width: 1000,
    height: 1333,
  },
  {
    src: "/photos/life-jacket.jpg",
    alt: "Lovemore Nyatsine in a tan leather jacket",
    width: 558,
    height: 623,
  },
];

// To add a video: put the .mp4 and a cover image in public/videos/,
// then add one entry here. The newest video goes first.
const videos = [
  {
    slug: "dagga-boy",
    title: "Dagga Boy",
    text: "Most goals don't die at the finish. They die early, when your mind starts bargaining.",
    bookHref: "https://www.amazon.com/dp/B0GYJLFNLV",
    bookCta: "Get Dagga Boy on Amazon",
  },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "White papers", href: "#white-papers" },
  { label: "Books", href: "#books" },
  { label: "Stories", href: "#stories" },
  { label: "Videos", href: "#videos" },
  { label: "Photos", href: "#photos" },
  { label: "Contact", href: "#contact" },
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

export default function Home() {
  return (
    <main className="site-shell">
      <JsonLd data={{ "@context": "https://schema.org", ...author }} />
      <div className="site-glow site-glow-left" />
      <div className="site-glow site-glow-right" />

      <header className="topbar">
        <div className="container topbar-inner">
          <div>
            <a href="#hero" className="brand-mark">
              Lovemore Nyatsine
            </a>
            <p className="brand-subtitle">
              Strategy | Transformation | Leadership
            </p>
          </div>

          <nav className="nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#contact" className="nav-cta">
              Book me to speak
            </a>
          </nav>
        </div>
      </header>

      <section id="hero" className="photo-hero">
        <div className="photo-hero-image">
          <Image
            src="/photos/hero.jpg"
            alt="Lovemore Nyatsine speaking at a lectern"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="container photo-hero-inner">
          <div className="photo-hero-copy reveal">
            <h1>
              Turn strategy into results, without burning out the people who
              deliver them.
            </h1>
            <div className="hero-actions">
              <a href="#books" className="button button-gold">
                Get the books
              </a>
              <a href="#contact" className="button button-outline">
                Book me to speak
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section hello">
        <div className="container hello-grid">
          <div className="hello-photo reveal">
            <Image
              src="/photos/hello.jpg"
              alt="Lovemore Nyatsine seated on a sofa, smiling"
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
            />
          </div>
          <div className="hello-copy section-heading reveal reveal-delay">
            <span className="eyebrow">Hello</span>
            <h2>I’m Lovemore.</h2>
            <p>
              I am a strategy and transformation executive, author, speaker, and
              ultramarathon runner. I write about what holds when the plan
              doesn’t.
            </p>
            <p>
              By day I am Chief of Staff to the Group CEO of a technology
              company. I take complex problems, cut through them, and turn
              strategy into clear steps the business can act on.
            </p>
            <p>
              I am also a PhD candidate, researching AI and transformational
              leadership.
            </p>
            <a
              href="https://www.linkedin.com/in/lovemorenyatsine/"
              className="text-link"
              target="_blank"
              rel="noreferrer"
            >
              See my full profile on LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="section section-books">
        <div className="container">
          <div className="section-heading paths-heading reveal">
            <h2>How can I help you?</h2>
          </div>
          <div className="paths">
            {paths.map((path) => (
              <a key={path.title} href={path.href} className="path-card">
                <span className="path-photo">
                  <Image
                    src={path.image}
                    alt={path.alt}
                    fill
                    sizes="(max-width: 767px) 50vw, 25vw"
                  />
                </span>
                <span className="path-body">
                  <strong>{path.title}</strong>
                  <span>{path.text}</span>
                  <span className="text-link">{path.cta}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <SavingsBookTeaser />

      <section className="proof">
        <div className="container proof-inner">
          <figure className="proof-quote">
            <blockquote>
              “No briefing. No plan. Just a question, and a decision.”
            </blockquote>
            <figcaption>
              On being asked to lead my company’s response on the ground to
              Cyclone Idai, March 2019
            </figcaption>
          </figure>
          <ul className="proof-list">
            {proof.map((item) => (
              <li key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="white-papers" className="section section-papers">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow">White papers</span>
            <h2>Hard questions, checked against the evidence</h2>
          </div>
          <PaperList papers={papers.slice(0, 1)} />
          <a href="/white-papers" className="text-link">
            See the White Papers page
          </a>
        </div>
      </section>

      <section id="books" className="section">
        <div className="container">
          <div className="featured-book reveal">
            <div className="featured-book-cover">
              <Image
                src={`/books/${featuredBook.slug}.jpg`}
                alt={`Front cover of ${featuredBook.title} by Lovemore Nyatsine`}
                fill
                sizes="(max-width: 767px) 70vw, 380px"
              />
            </div>
            <div className="section-heading">
              <span className="eyebrow">Featured book</span>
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

          <SeriesTeaser />

          <h3 className="more-books-heading">More books</h3>
          <BookGrid books={moreBooks.slice(0, 4)} />
          <details className="all-books">
            <summary>See {moreBooks.length - 4} more books</summary>
            <BookGrid books={moreBooks.slice(4)} />
          </details>
        </div>
      </section>

      <section id="stories" className="section section-stories">
        <div className="container">
          <div className="section-heading stories-heading reveal">
            <span className="eyebrow">Stories</span>
            <h2>Real stories, and what they taught me</h2>
          </div>
          <StoryList stories={stories.slice(0, 3)} featured />
          {stories.length > 3 && (
            <a href="/stories" className="text-link">
              See all stories
            </a>
          )}
        </div>
      </section>

      <section id="videos" className="section section-videos">
        <div className="container">
          <div className="section-heading videos-heading reveal">
            <span className="eyebrow">Videos</span>
            <h2>Short films from my books</h2>
          </div>
          <ul className="video-grid">
            {videos.map((video) => (
              <li key={video.slug} className="video-card">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={`/videos/${video.slug}-poster.jpg`}
                  aria-label={`${video.title} video`}
                >
                  <source src={`/videos/${video.slug}.mp4`} type="video/mp4" />
                </video>
                <div className="video-card-body">
                  <strong>{video.title}</strong>
                  <span>{video.text}</span>
                  <a
                    href={video.bookHref}
                    className="text-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {video.bookCta}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="photos" className="section section-books">
        <div className="container">
          <div className="section-heading photos-heading reveal">
            <h2>On stage and on the road</h2>
          </div>
        </div>
        <PhotoCarousel photos={photos} />
      </section>

      <section id="email" className="section">
        <div className="container newsletter-card reveal">
          <div>
            <span className="eyebrow">A gift from me</span>
            <h2>Five questions before your next big plan.</h2>
            <p>
              A free three-minute article on getting results without burning out
              your people. Then one short letter from me each month.
            </p>
          </div>

          <NewsletterForm />
        </div>
      </section>

      <section id="contact" className="section section-contact">
        <div className="container contact-grid">
          <div className="section-heading reveal">
            <span className="eyebrow">Contact</span>
            <h2>Get in touch</h2>
            <p className="section-copy">
              For speaking, coaching, consulting, and book enquiries.
            </p>
          </div>

          <div className="contact-card reveal reveal-delay">
            <ContactEmail />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="brand-mark brand-mark-footer">Lovemore Nyatsine</div>
            <p className="brand-subtitle">Strategy | Transformation | Leadership</p>
          </div>
          <Image
            src="/katalytic-logo.png"
            alt="Katalytic"
            width={480}
            height={347}
            className="footer-logo"
          />
          <div className="footer-social" aria-label="Social links">
            <span>Social</span>
            <div>
              <a
                href="https://www.linkedin.com/in/lovemorenyatsine/"
                target="_blank"
                rel="noreferrer"
                aria-label="Lovemore Nyatsine on LinkedIn"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.3 8h4.4v15H.3V8Zm7.2 0h4.2v2.05h.06c.58-1.1 2-2.25 4.13-2.25 4.42 0 5.24 2.9 5.24 6.68V23h-4.4v-7.55c0-1.8-.03-4.12-2.5-4.12-2.52 0-2.9 1.97-2.9 4V23H7.5V8Z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://www.facebook.com/lovemore.nyatsine"
                target="_blank"
                rel="noreferrer"
                aria-label="Lovemore Nyatsine on Facebook"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.96h-1.5c-1.49 0-1.95.93-1.95 1.88v2.28h3.32l-.53 3.49H13.9V24C19.61 23.1 24 18.1 24 12.07Z" />
                </svg>
                Facebook
              </a>
              <a
                href="https://x.com/LovemoreNyatsin"
                target="_blank"
                rel="noreferrer"
                aria-label="Lovemore Nyatsine on X"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
                </svg>
                X
              </a>
            </div>
          </div>
          <p className="footer-copy">
            © 2026 Lovemore Nyatsine. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
