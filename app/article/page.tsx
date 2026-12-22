import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Five questions before your next big plan | Lovemore Nyatsine",
  robots: { index: false },
};

export default function ArticlePage() {
  return (
    <main className="site-shell simple-page">
      <div className="container simple-page-inner">
        <a href="/" className="brand-mark">
          Lovemore Nyatsine
        </a>
        <h1>Five questions before your next big plan</h1>
        <p>Thank you for joining me. Here is the article I promised.</p>
        <p className="article-placeholder">The article will appear here.</p>
        <div className="book-card-links">
          <a href="/#books" className="text-link">
            See the books
          </a>
          <a href="/#contact" className="text-link">
            Invite me to speak
          </a>
        </div>
      </div>
    </main>
  );
}
