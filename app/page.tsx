import Image from "next/image";
import { ContactEmail } from "./ContactEmail";
import { JsonLd } from "./JsonLd";
import { seriesBooks } from "./mbegu-series/books";
import { SeriesCovers } from "./mbegu-series/SeriesTeaser";
import { NewsletterForm } from "./NewsletterForm";
import { OldLinks } from "./OldLinks";
import { author } from "./site";
import { stories } from "./stories/stories";
import { StoryList } from "./stories/StoryList";

const paths = [
  {
    label: "Consulting",
    title: "Solve a business problem",
    text: "I turn strategy into a plan people can act on, lead change so it lasts, and grow leaders.",
    cta: "Get in touch",
    href: "#contact",
    image: "/photos/life-conference.jpg",
    alt: "Lovemore Nyatsine in a blue jacket at a conference, arms folded",
  },
  {
    label: "Coaching",
    title: "Find my purpose",
    text: "One-to-one coaching to find meaning, choose your direction, and move forward.",
    cta: "Coach with me",
    href: "#contact",
    image: "/photos/path-coaching.jpg",
    alt: "Lovemore Nyatsine smiling in an office, arms folded",
  },
  {
    label: "Speaking and keynotes",
    title: "Inspire my team",
    text: "Talks and workshops that leave people ready to act, on leadership, change, and AI.",
    cta: "Book me to speak",
    href: "#contact",
    image: "/photos/path-speaking.jpg",
    alt: "Lovemore Nyatsine on stage, reading from a tablet",
  },
  {
    label: "Books and white papers",
    title: "Learn something practical",
    text: "Honest books on building influence, leading in a crisis, and finishing what you start.",
    cta: "Read the books",
    href: "#books",
    more: { label: "See white papers", href: "/white-papers" },
    image: "/photos/path-books.jpg",
    alt: "Lovemore Nyatsine at a desk beside a painting of a buffalo",
  },
];

const proof = [
  { value: "20+", label: "years in telecoms, consulting, mining, and non-profits" },
  { value: "6", label: "African countries" },
  { value: "2026", label: "Wellness C-Suite Leader of the Year (Platinum)" },
  { value: "2024", label: "Leadership Coach of the Year" },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Books", href: "/books" },
  { label: "White papers", href: "/white-papers" },
  { label: "Stories", href: "/stories" },
  { label: "Tools", href: "/tools" },
];

// The way to everything that has a page of its own.
const footerLinks = [
  { label: "Books", href: "/books" },
  { label: "The Mbegu Series", href: "/mbegu-series" },
  { label: "White papers", href: "/white-papers" },
  { label: "Stories", href: "/stories" },
  { label: "Videos", href: "/videos" },
  { label: "Photos", href: "/photos" },
  { label: "Tools", href: "/tools" },
];

const firstBook = seriesBooks[0];

export default function Home() {
  return (
    <main className="site-shell home">
      <OldLinks />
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
              Contact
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
            <p className="photo-hero-line">
              Consulting, coaching and speaking for leaders and their teams.
            </p>
            <div className="hero-actions">
              <a href="#work-with-me" className="button button-gold">
                Work with me
              </a>
              <a href="#books" className="button button-outline">
                Get the books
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
            <div className="hello-links">
              <a
                href="https://www.linkedin.com/in/lovemorenyatsine/"
                className="text-link"
                target="_blank"
                rel="noreferrer"
              >
                See my full profile on LinkedIn
              </a>
              <a href="/photos" className="text-link">
                See photos
              </a>
            </div>
          </div>
        </div>
        <div className="container">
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

      <section id="work-with-me" className="section section-books">
        <div className="container">
          <div className="section-heading paths-heading reveal">
            <h2>How can I help you?</h2>
          </div>
          <div className="paths">
            {paths.map((path) => (
              <div key={path.title} className="path-card">
                <span className="path-photo">
                  <Image
                    src={path.image}
                    alt={path.alt}
                    fill
                    sizes="(max-width: 767px) 50vw, 25vw"
                  />
                  <span className="path-label">{path.label}</span>
                </span>
                <span className="path-body">
                  <strong>{path.title}</strong>
                  <span>{path.text}</span>
                  <a href={path.href} className="text-link path-link">
                    {path.cta}
                  </a>
                  {path.more && (
                    <a href={path.more.href} className="text-link path-more">
                      {path.more.label}
                    </a>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="books" className="section">
        <div className="container series-feature">
          <div className="section-heading">
            <span className="eyebrow">Books for business</span>
            <h2>The Mbegu Series</h2>
            <p>
              Five practical books on strategy, AI, change, leadership and
              getting plans done. Each one answers one question.
            </p>
            <p>
              Start with Book One, <strong>{firstBook.title}</strong>. Books One
              and Two are out now, on Kindle and in paperback.
            </p>
            <div className="book-card-links">
              <a
                href={firstBook.kindle}
                className="button button-primary"
                target="_blank"
                rel="noreferrer"
              >
                Get {firstBook.title}
              </a>
              <a href="/mbegu-series" className="text-link">
                See the series
              </a>
              <a href="/books" className="text-link">
                All my books
              </a>
            </div>
          </div>
          <SeriesCovers />
        </div>
      </section>

      <section id="stories" className="section section-books">
        <div className="container">
          <div className="section-heading stories-heading">
            <span className="eyebrow">Latest story</span>
            <h2>Real stories, and what they taught me</h2>
          </div>
          <StoryList stories={stories.slice(0, 1)} featured />
          <a href="/stories" className="text-link">
            More stories
          </a>
        </div>
      </section>

      <section id="contact" className="section section-contact">
        <div className="container contact-grid">
          <div className="section-heading">
            <span className="eyebrow">Contact</span>
            <h2>Get in touch</h2>
            <p className="section-copy">
              For speaking, coaching, consulting, and book enquiries.
            </p>
            <ContactEmail />
          </div>

          <div id="email" className="newsletter-card">
            <div>
              <span className="eyebrow">A gift from me</span>
              <h3>Five questions before your next big plan.</h3>
              <p>
                A free three-minute article on getting results without burning
                out your people. Then one short letter from me each month.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>

      <footer className="footer">
        <nav className="container footer-links" aria-label="More on this website">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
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
