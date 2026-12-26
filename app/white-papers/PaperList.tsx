import Image from "next/image";
import type { Paper } from "./papers";

export function PaperList({ papers }: { papers: Paper[] }) {
  return (
    <ul className="paper-list">
      {papers.map((paper) => (
        <li key={paper.slug}>
          <a href={`/white-papers/${paper.slug}`} className="paper-card">
            <span className="paper-card-cover">
              <Image
                src={`/white-papers/${paper.slug}-cover.png`}
                alt=""
                fill
                sizes="(max-width: 767px) 60vw, 260px"
              />
            </span>
            <span className="paper-card-body">
              <span className="paper-card-note">
                White paper {paper.number}.
                {paper.pages ? ` ${paper.pages} pages,` : ""} Free PDF
              </span>
              <strong>{paper.title}</strong>
              <span className="paper-card-subtitle">{paper.subtitle}</span>
              <span>{paper.description}</span>
              <span className="text-link">Read the summary</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
