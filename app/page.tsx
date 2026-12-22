import Image from "next/image";
import { ContactEmail } from "./ContactEmail";
import { NewsletterForm } from "./NewsletterForm";

const featuredBooks = [
  {
    title: "Dagga Boy",
    slug: "dagga-boy",
    note: "Not loudly. Not quickly. But fully.",
    description:
      "Not the fastest in the herd. The one who finishes. A way of living for anyone tired of starting strong and fading.",
    paperback: "https://www.amazon.com/dp/B0GYJLFNLV",
    ebook: "https://books2read.com/u/7kMBW8",
  },
  {
    title: "In the Eye of the Storm",
    slug: "eye-of-the-storm",
    note: "Leadership lessons from Cyclone Idai.",
    description:
      "When the plan is gone and people are still waiting for help, what does a leader do next? Lessons from the ground in 2019.",
    paperback: "https://www.amazon.com/dp/B0H1ZQHM7B",
    ebook: "https://books2read.com/u/8DklVB",
  },
  {
    title: "Hunt Like a Buffalo Hunter",
    slug: "hunt-like-a-buffalo-hunter",
    note: "Precision, patience, and power.",
    description:
      "A reflective leadership work on patience, discipline, resilience, and the long game of meaningful pursuit.",
    paperback: "https://www.amazon.com/dp/B0GYMVDH9L",
  },
];

const moreBooks = [
  {
    title: "The Room Before the Room",
    slug: "the-room-before-the-room",
    line: "Building influence before you need it.",
    href: "https://books2read.com/u/zpDynL",
  },
  {
    title: "Mantles & Titles",
    slug: "mantles-and-titles",
    line: "It is not what you are called. It is what you answer to.",
    href: "https://books2read.com/u/dK5aX5",
  },
  {
    title: "Between Two Oceans",
    slug: "between-two-oceans",
    line: "What an ultramarathon teaches about endurance.",
    href: "https://books2read.com/u/jKr7ND",
  },
  {
    title: "Rise Like an Eagle",
    slug: "rise-like-an-eagle",
    line: "Renewal, reinvention, and rising again.",
    href: "https://books2read.com/u/neZPNe",
  },
  {
    title: "Seeds of Greatness",
    slug: "seeds-of-greatness",
    line: "Awaken what was planted in you.",
    href: "https://books2read.com/u/7kMBVj",
  },
  {
    title: "Drawn Out",
    slug: "drawn-out",
    line: "Old stories, new eyes.",
    href: "https://books2read.com/u/K90qx5",
  },
  {
    title: "Becoming, Deliberately",
    slug: "becoming-deliberately",
    line: "Notes from a life still forming.",
    href: "https://books2read.com/u/7kMPdR",
  },
  {
    title: "MaHotDogs",
    slug: "mahotdogs",
    line: "A novel of love, silence, and a country in transit.",
    href: "https://books2read.com/u/6Qyqk0",
  },
];

const contentStreams = [
  "Leadership",
  "Endurance & the long game",
  "Strategy & execution",
  "Book excerpts",
  "Features & interviews",
];

const roles = [
  "Leadership",
  "Strategy",
  "Transformation",
  "AI",
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Books", href: "#books" },
  { label: "Writing", href: "#writing" },
  { label: "Platform", href: "#platform" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="site-shell">
      <div className="site-glow site-glow-left" />
      <div className="site-glow site-glow-right" />

      <header className="topbar">
        <div className="container topbar-inner">
          <div>
            <a href="#hero" className="brand-mark">
              Lovemore Nyatsine
            </a>
            <p className="brand-subtitle">
              Author, coach, speaker, and executive leader
            </p>
          </div>

          <nav className="nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="hero" className="hero">
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <span className="eyebrow">Becoming, deliberately.</span>
            <h1>
              Turn strategy into results, without burning out the people who
              deliver them.
            </h1>
            <p className="hero-lead">
              I’m Lovemore Nyatsine: strategy executive, speaker, coach, and
              ultramarathon runner. I write about what holds when the plan
              doesn’t.
            </p>

            <div className="hero-actions">
              <a href="#books" className="button button-primary">
                Get the books
              </a>
              <a href="#contact" className="button button-secondary">
                Book me to speak
              </a>
            </div>

            <div className="role-list">
              {roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </div>
          </div>

          <div className="hero-panel reveal reveal-delay">
            <div className="hero-panel-frame">
              <h2>
                Lived experience, not theory.
              </h2>
              <p>
                Over 20 years in telecoms, consulting, mining, and non-profits,
                across six African countries.
              </p>
            </div>

            <div className="hero-note">
              <span className="stat-value">
                {featuredBooks.length + moreBooks.length}
              </span>
              <span className="stat-label">Eleven books. One throughline.</span>
            </div>

            <div className="hero-quote">
              <span className="hero-quote-label">Cyclone Idai, March 2019</span>
              <p>
                “No briefing. No plan. Just a question, and a decision.”
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container section-grid">
          <div className="section-heading reveal">
            <span className="eyebrow">About</span>
            <h2>About Lovemore</h2>
            <div className="about-portrait">
              <Image
                src="/lovemore_image.jpg"
                alt="Lovemore Nyatsine in conversation on stage"
                fill
                sizes="(max-width: 767px) 100vw, 45vw"
              />
            </div>
          </div>

          <div className="about-card reveal reveal-delay">
            <p className="about-intro">
              I am Chief of Staff to a Group CEO in telecoms. I take complex
              problems, cut through them, and turn strategy into clear steps the
              business can act on.
            </p>
            <p>
              In March 2019 I was asked to lead my company’s response on the
              ground to Cyclone Idai. As CEO of Higherlife Foundation, I brought four
              separate organisations onto one shared services platform. I also
              run ultra marathons, and I have learned as much about leadership
              on the road as in any boardroom.
            </p>
            <p>
              I am a PhD candidate at International Leadership University in
              Kenya, researching AI and transformational leadership.
            </p>
            <div className="about-metrics">
              <div>
                <span>Speaking</span>
                <strong>
                  Keynotes and workshops on leadership, strategy,
                  transformation, and AI.
                </strong>
              </div>
              <div>
                <span>Coaching</span>
                <strong>
                  Executive coaching. Leadership Coach of the Year 2024.
                </strong>
              </div>
              <div>
                <span>Wellness</span>
                <strong>
                  Wellness C-Suite Leader of the Year 2026 (Platinum).
                </strong>
              </div>
            </div>
            <a
              href="https://www.linkedin.com/in/lovemorenyatsine/"
              className="text-link about-linkedin"
              target="_blank"
              rel="noreferrer"
            >
              See my full profile on LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section id="books" className="section section-books">
        <div className="container">
          <div className="section-row reveal">
            <div className="section-heading compact books-heading">
              <span className="eyebrow">Books</span>
              <h2>The Books</h2>
            </div>
            <p className="section-copy">
              Eleven books tracing one throughline — how a life is formed, what
              it carries, and what it answers to.
            </p>
          </div>

          <div className="book-grid">
            {featuredBooks.map((book, index) => (
              <article
                key={book.slug}
                className={`book-card book-card-${book.slug} reveal reveal-step-${index + 1}`}
              >
                <div className="book-card-media">
                  <Image
                    src={`/books/${book.slug}.jpg`}
                    alt={`Front cover of ${book.title} by Lovemore Nyatsine`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  />
                </div>
                <div className="book-card-body">
                  <span className="book-card-note">{book.note}</span>
                  <h3>{book.title}</h3>
                  <p>{book.description}</p>
                  <div className="book-card-links">
                    <a
                      href={book.paperback}
                      className="button button-primary"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Buy ${book.title} in paperback on Amazon`}
                    >
                      Buy the paperback
                    </a>
                    {book.ebook && (
                      <a
                        href={book.ebook}
                        className="text-link"
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Get ${book.title} as an e-book`}
                      >
                        Get the e-book
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="more-books-heading">More books</h3>
          <ul className="more-books">
            {moreBooks.map((book) => (
              <li key={book.slug}>
                <a href={book.href} target="_blank" rel="noreferrer">
                  <span className="more-books-cover">
                    <Image
                      src={`/books/${book.slug}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 50vw, 25vw"
                    />
                  </span>
                  <strong>{book.title}</strong>
                  <span className="more-books-line">{book.line}</span>
                  <span className="text-link">Get the e-book</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="writing" className="section section-writing">
        <div className="container writing-grid">
          <div className="writing-copy reveal">
            <span className="eyebrow">Writing and ideas</span>
            <h2>Writing & Ideas</h2>
            <p>
              Essays and reflections on leadership, endurance, execution, and
              becoming — gathered here so they can be returned to, not just
              scrolled past.
            </p>
          </div>

          <div className="writing-panel reveal reveal-delay">
            <div className="writing-panel-header">
              <span>Categories</span>
              <strong>Ready to fill</strong>
            </div>

            <div className="tag-grid">
              {contentStreams.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <span id="platform" className="anchor-target" aria-hidden="true" />

      <section id="email" className="section">
        <div className="container newsletter-card reveal">
          <div>
            <span className="eyebrow">Email list</span>
            <h2>Stay close to the work.</h2>
            <p>
              A monthly letter with new essays, book updates, and reflections on
              leadership and becoming. No noise. No filler. Unsubscribe any
              time.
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
              For speaking, media, advisory, and book enquiries.
            </p>
          </div>

          <div className="contact-card reveal reveal-delay">
            <div>
              <span>Speaking & media</span>
              <strong>Selected conversations, interviews, and features.</strong>
            </div>
            <div>
              <span>Books</span>
              <strong>Launches, excerpts, and reader engagement.</strong>
            </div>
            <div>
              <span>Advisory</span>
              <strong>Strategic advisory through Katalytic</strong>
            </div>
            <ContactEmail />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="brand-mark brand-mark-footer">Lovemore Nyatsine</div>
            <p className="brand-subtitle">Becoming, deliberately.</p>
          </div>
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
