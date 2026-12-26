"use client";

import { useState } from "react";
import type { Paper } from "./papers";
import { paperUrl } from "./papers";

// Harvard style. The reader's own date goes in when the page has loaded,
// because Harvard asks for the day the page was read.
export function CiteBox({ paper }: { paper: Paper }) {
  const [note, setNote] = useState("");
  const year = paper.date.slice(0, 4);
  const title = paper.citeTitle;
  const after = `. White Paper ${paper.number}. Katalytic. Available at: ${paperUrl(paper)}`;

  async function copy() {
    const today = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    try {
      await navigator.clipboard.writeText(
        `Nyatsine, L. (${year}) ${title}${after} (Accessed: ${today}).`,
      );
      setNote("Copied, with today’s date");
    } catch {
      setNote("Please select the text and copy it");
    }
  }

  return (
    <div className="paper-cite">
      <p>
        Nyatsine, L. ({year}) <em>{title}</em>
        {after} (Accessed: day month year).
      </p>
      <button type="button" className="contact-email-copy" onClick={copy}>
        Copy the reference
      </button>
      <span role="status">{note}</span>
    </div>
  );
}
