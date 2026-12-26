import { bookHtml } from "./markup";
import "./savings-book.css";

// The picture on the home page shows a book that is partly stamped.
const picture = {
  __html: bookHtml({ answers: [2, 3, 1, 3, 2, 3, 1, 2, 0, 2, 3, 1] }),
};

export function SavingsBookTeaser() {
  return (
    <section id="savings-book" className="section savings-teaser">
      <div className="container savings-teaser-grid">
        <div className="section-heading">
          <span className="eyebrow">Free tool</span>
          <h2>What is in your reputation savings book?</h2>
          <p>
            Twelve short questions about your name, your work, and what people
            say when you are not in the room. Get your 90-day plan in about
            three minutes.
          </p>
          <a href="/savings-book" className="button button-primary">
            Open your book
          </a>
        </div>
        <div
          className="sb"
          aria-hidden="true"
          dangerouslySetInnerHTML={picture}
        />
      </div>
    </section>
  );
}
