import Image from "next/image";
import { ContactEmail } from "./ContactEmail";
import { NewsletterForm } from "./NewsletterForm";
import { PhotoCarousel } from "./PhotoCarousel";

const featuredBook = {
  title: "Dagga Boy",
  slug: "dagga-boy",
  note: "Not loudly. Not quickly. But fully.",
  description:
    "Not the fastest in the herd. The one who finishes. A way of living for anyone tired of starting strong and fading.",
  paperback: "https://www.amazon.com/dp/B0GYJLFNLV",
  ebook: "https://books2read.com/u/7kMBW8",
};

const moreBooks = [
  {
    title: "In the Eye of the Storm",
    slug: "eye-of-the-storm",
    line: "Leadership lessons from Cyclone Idai.",
    href: "https://www.amazon.com/dp/B0H1ZQHM7B",
    cta: "Buy the paperback",
  },
  {
    title: "Hunt Like a Buffalo Hunter",
    slug: "hunt-like-a-buffalo-hunter",
    line: "Precision, patience, and power.",
    href: "https://www.amazon.com/dp/B0GYMVDH9L",
    cta: "Buy the paperback",
  },
  {
    title: "The Room Before the Room",
    slug: "the-room-before-the-room",
    line: "Building influence before you need it.",
    href: "https://books2read.com/u/zpDynL",
    cta: "Get the e-book",
  },
  {
    title: "Mantles & Titles",
    slug: "mantles-and-titles",
    line: "It is not what you are called. It is what you answer to.",
    href: "https://books2read.com/u/dK5aX5",
    cta: "Get the e-book",
  },
  {
    title: "Between Two Oceans",
    slug: "between-two-oceans",
    line: "What an ultramarathon teaches about endurance.",
    href: "https://books2read.com/u/jKr7ND",
    cta: "Get the e-book",
  },
  {
    title: "Rise Like an Eagle",
    slug: "rise-like-an-eagle",
    line: "Renewal, reinvention, and rising again.",
    href: "https://books2read.com/u/neZPNe",
    cta: "Get the e-book",
  },
  {
    title: "Seeds of Greatness",
    slug: "seeds-of-greatness",
    line: "Awaken what was planted in you.",
    href: "https://books2read.com/u/7kMBVj",
    cta: "Get the e-book",
  },
  {
    title: "Drawn Out",
    slug: "drawn-out",
    line: "Old stories, new eyes.",
    href: "https://books2read.com/u/K90qx5",
    cta: "Get the e-book",
  },
  {
    title: "Becoming, Deliberately",
    slug: "becoming-deliberately",
    line: "Notes from a life still forming.",
    href: "https://books2read.com/u/7kMPdR",
    cta: "Get the e-book",
  },
  {
    title: "MaHotDogs",
    slug: "mahotdogs",
    line: "A novel of love, silence, and a country in transit.",
    href: "https://books2read.com/u/6Qyqk0",
    cta: "Get the e-book",
  },
];

const paths = [
  {
    title: "Read a book",
    text: "Stories and lessons on finishing, leading in a crisis, and becoming who you were made to be.",
    cta: "See the books",
    href: "#books",
    image: "/photos/path-books.jpg",
    alt: "Lovemore Nyatsine at a desk beside a painting of a buffalo",
  },
  {
    title: "Book me to speak",
    text: "Keynotes and workshops on leadership, strategy, transformation, and AI.",
    cta: "Invite me",
    href: "#contact",
    image: "/photos/path-speaking.jpg",
    alt: "Lovemore Nyatsine on stage, reading from a tablet",
  },
  {
    title: "Coach with me",
    text: "Executive coaching for leaders who want results without burning out their people.",
    cta: "Start a conversation",
    href: "#contact",
    image: "/photos/path-coaching.jpg",
    alt: "Lovemore Nyatsine smiling in an office, arms folded",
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
    src: "/photos/life-conference.jpg",
    alt: "Lovemore Nyatsine at a conference, arms folded",
    width: 1100,
    height: 1304,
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

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Books", href: "#books" },
  { label: "Photos", href: "#photos" },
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
            <span className="eyebrow">Becoming, deliberately.</span>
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
              I am a strategy executive, speaker, coach, and ultramarathon
              runner. I write about what holds when the plan doesn’t.
            </p>
            <p>
              By day I am Chief of Staff to a Group CEO in telecoms. I take
              complex problems, cut through them, and turn strategy into clear
              steps the business can act on.
            </p>
            <p>
              As CEO of Higherlife Foundation, I brought four separate
              organisations onto one shared services platform. I am now a PhD
              candidate at International Leadership University in Kenya,
              researching AI and transformational leadership. And I have
              learned as much about leadership on the road as in any boardroom.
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
                    sizes="(max-width: 767px) 100vw, 33vw"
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

          <h3 className="more-books-heading">Ten more books</h3>
          <ul className="more-books">
            {moreBooks.map((book) => (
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
                  <span className="more-books-line">{book.line}</span>
                  <span className="text-link">{book.cta}</span>
                </a>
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
