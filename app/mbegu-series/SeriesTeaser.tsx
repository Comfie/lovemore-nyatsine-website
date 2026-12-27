import Image from "next/image";
import { coverSrc, seriesBooks } from "./books";

export function SeriesTeaser() {
  return (
    <div className="series-teaser">
      <div>
        <span className="eyebrow">Books for business</span>
        <h3>The Mbegu Series</h3>
        <p>
          Five practical books on strategy, AI, change, leadership and getting
          plans done. Each one answers one question.
        </p>
        <a href="/mbegu-series" className="button button-primary">
          See the series
        </a>
      </div>
      <SeriesCovers />
    </div>
  );
}

export function SeriesCovers() {
  return (
    <ul className="series-teaser-covers">
      {seriesBooks.map((book) => (
        <li key={book.slug}>
          <a href={`/mbegu-series#${book.slug}`}>
            <Image
              src={coverSrc(book)}
              alt={`${book.title}, Book ${book.number} in The Mbegu Series`}
              width={800}
              height={1200}
              sizes="(max-width: 767px) 30vw, 130px"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
