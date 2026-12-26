import type { Metadata } from "next";
import { JsonLd } from "../JsonLd";
import { author, siteUrl } from "../site";
import { SavingsBook } from "./SavingsBook";
import "./savings-book.css";

const title = "Reputation Savings Book: a free leadership self-check";
const description =
  "Twelve short questions about your name, your work and what people say when you are not in the room. Get a 90-day plan in about three minutes. Free, with no sign-up.";

export const metadata: Metadata = {
  title: `${title} | Lovemore Nyatsine`,
  description,
  alternates: { canonical: "/savings-book" },
  openGraph: {
    type: "website",
    url: "/savings-book",
    siteName: "Lovemore Nyatsine",
    title,
    description,
    images: [
      {
        url: "/savings-book/share.jpg",
        width: 1200,
        height: 630,
        alt: "An open savings book with violet stamps beside the words What is in your reputation savings book?",
      },
    ],
  },
};

export default function SavingsBookPage() {
  return (
    <main className="site-shell">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Reputation Savings Book",
          url: `${siteUrl}/savings-book`,
          description,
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
          <a href="/" className="text-link">
            Back to the website
          </a>
        </div>
      </header>
      <SavingsBook />
      <footer className="savings-footer">
        <div className="container">
          <p>
            © 2026 Lovemore Nyatsine. Built on The Room Before the Room.{" "}
            <a href="/privacy#savings-book">Privacy</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
