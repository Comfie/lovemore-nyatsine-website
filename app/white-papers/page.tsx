import type { Metadata } from "next";
import { ContactEmail } from "../ContactEmail";
import { PaperList } from "./PaperList";
import { papers } from "./papers";

const title = "White papers by Lovemore Nyatsine";
const description =
  "Free white papers on strategy, transformation, leadership and AI. Each takes one management problem, shows the evidence and ends with a test you can run.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/white-papers" },
  openGraph: {
    type: "website",
    url: "/white-papers",
    siteName: "Lovemore Nyatsine",
    title,
    description,
    images: [
      {
        url: `/white-papers/${papers[0].slug}-share.png`,
        width: 1200,
        height: 630,
        alt: papers[0].title,
      },
    ],
  },
};

const standards = [
  {
    title: "One problem at a time",
    text: "Each paper takes a question that a management team has to answer, and answers it at the start.",
  },
  {
    title: "Sources you can check",
    text: "Every figure has a published source. Company cases come from public information only.",
  },
  {
    title: "Honest about limits",
    text: "Each paper says what the evidence does not show, and which of its tools are still being tested.",
  },
];

export default function WhitePapersPage() {
  return (
    <main className="site-shell">
      <div className="container stories-page papers-page">
        <div className="story-top">
          <a href="/" className="brand-mark">
            Lovemore Nyatsine
          </a>
          <a href="/" className="text-link">
            Back to the website
          </a>
        </div>
        <div className="section-heading">
          <h1>White papers</h1>
          <p className="paper-intro">
            What the evidence says about one management problem, and a test you
            can run in your own company. Free to read and share.
          </p>
        </div>
        <PaperList papers={papers} />
        <ul className="paper-standards">
          {standards.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
        <section className="paper-talk">
          <div>
            <h2>Working on one of these problems?</h2>
            <p>
              Through Katalytic, I help you grow your business and turn plans
              into results.
            </p>
          </div>
          <ContactEmail />
        </section>
        <p className="paper-small">
          These are practitioner papers. They have not been through academic peer
          review, and the views in them are my own.
        </p>
      </div>
    </main>
  );
}
