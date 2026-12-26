import { siteUrl } from "../site";

export type Paper = {
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  // The title in Harvard form: capitals only where a sentence has them.
  citeTitle: string;
  searchTitle: string;
  description: string;
  date: string;
  pages?: number;
  minutes?: number;
  pdf: string;
  topics: string[];
  summary: string[];
  findings: string[];
  exhibit: {
    title: string;
    alt: string;
    source: string;
    width: number;
    height: number;
  };
  offer: string;
  notes: string;
};

// To add a paper: put five files in public/white-papers/, then add one entry
// here. The newest paper goes first. The home page, the White Papers page, the
// paper's own page and the sitemap all read from this list.
//   the PDF, named as in "pdf", with no spaces
//   <slug>-cover.png    the first page of the PDF, 840 x 1188
//   <slug>-exhibit.png  the main exhibit
//   <slug>-exhibit-phone.png  the same exhibit, tall, for phones
//   <slug>-share.png    1200 x 630, shown when the link is shared
//
// searchTitle and description: what Google shows. Keep the title under about
//   60 characters and the description under about 155.
// date: the day the paper goes live, as YYYY-MM-DD.
export const papers: Paper[] = [
  {
    slug: "one-gap-is-enough",
    number: 1,
    title: "One Gap Is Enough",
    subtitle: "What a company has to get right before AI pays",
    citeTitle:
      "One gap is enough: what a company has to get right before AI pays",
    searchTitle: "What to get right before AI pays",
    description:
      "A practitioner paper on six conditions a company needs before AI pays, with a one-hour readiness check and a 90-day plan.",
    date: "2026-12-27",
    pages: 12,
    minutes: 20,
    pdf: "one-gap-is-enough-nyatsine-2026.pdf",
    topics: ["AI and value", "AI readiness", "Strategy execution", "Africa"],
    summary: [
      "Most organisations now use AI, and most cannot find it in their accounts. This paper offers one reason that managers can act on.",
      "Six conditions decide whether AI pays: target, information, work, people, control and return. If one is missing, strength in the other five does not make up for it. So a company should not average its readiness. It should treat each condition as a gate.",
      "The paper sets out the evidence and its limits, takes questions from three published cases, and ends with a one-hour Readiness Check and a 90-day plan. The check is new and untested.",
    ],
    findings: [
      "In one global survey, nearly nine in ten organisations use AI, and about 6 percent see a large effect on operating profit.",
      "Controlled studies find that the same AI tool can help one business and hurt another.",
      "A total readiness score can hide a missing condition, so this paper argues that a zero on any one should stop the project until it is fixed.",
      "The authors of a trial at 16 of Penda Health’s facilities in Kenya concluded that the AI helper was safe but did not reduce treatment failure within 14 days.",
    ],
    exhibit: {
      title: "Both projects score 10 out of 12, and only one is ready",
      alt: "Two invented projects that both score 10 out of 12. Project A has a zero for control and waits. Project B has no zero and starts with one team.",
      source:
        "Both projects are invented. Scores use the paper’s Readiness Check: 0 is missing, 1 is partly there, 2 is ready.",
      width: 1848,
      height: 858,
    },
    offer:
      "Score one AI project with your management team, using the Readiness Check in the paper. Then write and tell me what you found.",
    notes:
      "This is a practitioner paper and has not been peer reviewed. The rule and the Readiness Check are my own and have not been tested across companies. The views are mine, and not those of any organisation I work with.",
  },
];

export function paperDate(paper: Paper) {
  return new Date(paper.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const paperUrl = (paper: Paper) =>
  `${siteUrl}/white-papers/${paper.slug}`;
