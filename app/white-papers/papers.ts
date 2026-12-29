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
  // The heading above the offer. Left out, it is "Try the check on one project".
  offerTitle?: string;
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
    slug: "give-the-hour-a-job",
    number: 2,
    title: "Give the Hour a Job",
    subtitle: "How time saved with AI becomes money a company can count",
    citeTitle:
      "Give the hour a job: how time saved with AI becomes money a company can count",
    searchTitle: "How time saved with AI becomes money",
    description:
      "A practitioner paper on where the time saved with AI goes, the three decisions that turn it into money, and a one-page plan to fill in.",
    date: "2026-12-29",
    pages: 10,
    minutes: 15,
    pdf: "give-the-hour-a-job-nyatsine-2026.pdf",
    topics: ["AI and value", "Productivity", "Strategy execution", "Africa"],
    summary: [
      "AI does save time. In many companies nobody has said what that time is for, so it slips into other tasks and never reaches the accounts.",
      "A saved hour can leak in five places on its way to the accounts. A clock finds the first two. Only somebody in charge can close the other three, by giving the hour a job, making room for it and agreeing how to count it.",
      "The paper sets out the evidence and its limits, reads three published cases, and ends with a one-page Hour Plan and a 30-day plan. The Hour Plan is new and has not been tested.",
    ],
    findings: [
      "In one large survey, 42 percent of frontline staff who use AI regularly say they save a working day a week or more.",
      "In the same survey, 66 percent get limited or no guidance on what to do with the time.",
      "A study of office staff in 66 firms measured about two hours a week saved on email, and no detectable change in how much work they did, or which work.",
      "In an experiment with 515 start-ups that all got AI tools, those that also studied how other firms had reorganised their work were 11 percentage points more likely to have paying customers by week ten.",
    ],
    exhibit: {
      title: "Both save 90 hours a month, and only one can find them in the accounts",
      alt: "Two invented companies. In both, the supplier claims 160 hours a month, the clock shows 120, and 90 are left after correcting. Company A decided nothing and loses 340 dollars a month. Company B decided before it bought, used 64 hours to call customers, and gains 980 dollars a month.",
      source:
        "Both companies are invented. Hours are for a month. The sums are worked out on page 5 of the paper.",
      width: 1848,
      height: 632,
    },
    offerTitle: "Try the plan on one use of AI",
    offer:
      "Fill in the Hour Plan on page 7. If you get stuck, write to me. I would be glad to go through one use of AI with you and your finance director.",
    notes:
      "This is a practitioner paper and has not been peer reviewed. The argument and the Hour Plan are my own and have not been tested across companies. The views are mine, and not those of any organisation I work with.",
  },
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
