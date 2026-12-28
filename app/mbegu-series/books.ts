export type Edition = "Kindle" | "Paperback";

export type SeriesBook = {
  slug: string;
  /* A new cover gets a new file name, so that browsers drop the old one. */
  cover: string;
  number: string;
  title: string;
  subtitle: string;
  question: string;
  text: string;
  toolName: string;
  toolText: string;
  isbn?: string;
  /* Editions that Amazon has published, with or without an address yet. */
  published: Edition[];
  kindle: string;
  paperback: string;
};

// HOW TO SWITCH ON A BUTTON
// Paste the book's Amazon page address into kindle or paperback on the day
// that edition is on sale, and add the edition to published. While the address
// is empty, the page says "coming soon", or "out on Amazon" once published.
// The same goes for the whole series on Amazon: paste its address below.
export const amazonSeries: string = "";

export const seriesBooks: SeriesBook[] = [
  {
    slug: "built-for-brittle",
    cover: "built-for-brittle.jpg",
    number: "One",
    title: "Built for Brittle",
    subtitle: "How Business Wins When the Ground Breaks",
    question: "What could break under my business?",
    text: "Every business stands on things it does not own: a currency, a licence, a road, somebody else’s trust. This book helps you find the one that could break, and decide what to do about it.",
    toolName: "The Load Map",
    toolText:
      "Score seven outside supports and one inside, and see where you are most exposed.",
    isbn: "9798157274337",
    published: ["Kindle", "Paperback"],
    kindle: "https://www.amazon.com/dp/B0HXY5JWBW",
    paperback: "https://www.amazon.com/dp/B0HY1QLZLX",
  },
  {
    slug: "prepare-the-ground",
    cover: "prepare-the-ground.jpg",
    number: "Two",
    title: "Prepare the Ground",
    subtitle: "How Businesses Turn AI Into Value and Growth",
    question: "Where will AI pay?",
    text: "Your competitors can buy the same AI. What it earns depends on the ground it lands on. This book helps you see which project is ready for your money, and how a saved hour becomes profit.",
    toolName: "The 6-5-3 model",
    toolText:
      "Six conditions to meet, five stages from a saved hour to the accounts, and the three ways AI reaches profit.",
    isbn: "9798157319083",
    published: ["Kindle", "Paperback"],
    kindle: "https://www.amazon.com/dp/B0HXYQ4WQG",
    paperback: "https://www.amazon.com/dp/B0HY1DPSKK",
  },
  {
    slug: "drum-beating",
    cover: "drum-beating-2.jpg",
    number: "Three",
    title: "Drum Beating",
    subtitle: "How to Keep Change Going After the Launch",
    question: "How do I keep a change going?",
    text: "A change does not fail on the day when people say no to it. It fades when nobody talks about it any more. This book helps you keep it going until it is simply how the work is done.",
    toolName: "The Change Drum",
    toolText:
      "See what is happening, solve what is stuck, speak so that people can answer, and keep the beat.",
    published: [],
    kindle: "",
    paperback: "",
  },
  {
    slug: "the-empty-seat",
    cover: "the-empty-seat-2.jpg",
    number: "Four",
    title: "The Empty Seat",
    subtitle: "How to Lead So the Business Runs Well Without You",
    question: "Can the business run without me?",
    text: "The test of a leader is what the business does well when the leader is away. This book shows you what to hand over, in what order, and the one thing to keep.",
    toolName: "The Five Handovers",
    toolText: "The aim, the voice, the decision, the skill and the seat.",
    published: [],
    kindle: "",
    paperback: "",
  },
  {
    slug: "approved-not-done",
    cover: "approved-not-done-2.jpg",
    number: "Five",
    title: "Approved, Not Done",
    subtitle:
      "How to Turn Strategy into Results Without Burning Out the People Who Deliver Them",
    question: "Why is our plan not moving?",
    text: "After a plan is approved, it spends most of its life waiting. This book helps you find where it is stuck and get it moving, without wearing people out.",
    toolName: "The Six Waits",
    toolText:
      "A choice, a decision, people and money, an owner, an honest date, or a user.",
    published: [],
    kindle: "",
    paperback: "",
  },
];

export const coverSrc = (book: SeriesBook) => `/books/mbegu/${book.cover}`;
