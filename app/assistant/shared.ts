// What the chat button, the chat window and the server all need to know.

// THE NAME. Change it here and nowhere else.
export const NAME = "Zano";

export const EMAIL = "lovemore@katalyticconsulting.com";
export const SITE = "https://lovemorenyatsine.com";

// Wherever the name is introduced, it is as "Zano, Lovemore's AI assistant".
export const LABEL = "Lovemore’s AI assistant";
export const GREETING = `Hello, I'm ${NAME}, Lovemore's AI assistant. Tap a question below, or ask me about his books, coaching, consulting or speaking.`;

// The opening questions, each with the name it is counted under in Google Analytics.
// A link such as /zano?ask=setback puts that question first, to match the post it is in.
export const STARTERS: Record<string, string> = {
  goals: "How do I set goals that will change my life this year?",
  promotion: "How do I position myself for a promotion this year?",
  rebrand: "How do I rebrand myself this year?",
  new_to_ai: "I'm new to AI. Where do I start?",
  ai_tools: "We bought AI tools and nothing has changed. What do I do?",
};

// Not on the page, but a link can still open with them: /zano?ask=setback. Each takes the place of
// one question above, so there are always five. To bring one back for good, move it up.
export const BY_LINK: Record<string, { words: string; instead: string }> = {
  discipline: { words: "How do I stay disciplined when motivation fades?", instead: "promotion" },
  setback: { words: "How do I bounce back after a setback?", instead: "rebrand" },
};

// Offered after an answer to a tapped question, beside the next opening question.
// Its answer is written here and not by the AI, so the email address is always right.
export const WORK = "How can I work with Lovemore?";
export const WORK_ANSWER = `Lovemore works with people in three ways:

- **Consulting:** turning strategy into a plan people can act on, and leading change that lasts.
- **Coaching:** one to one, to find your direction and move forward.
- **Speaking:** talks and workshops on leadership, change and AI.

Write to him at ${EMAIL}. Say who you are, what you need, and when. He settles fees and dates himself.`;

// How every answer on promotion ends, word for word. The quote is from chapter 1 of Mantles & Titles.
export const PROMOTION_BOOKS = `Two of Lovemore's books fit this. [The Room Before the Room](https://www.amazon.com/dp/B0HMX3YXLW) helps you build influence before the decision is made. [Mantles & Titles](https://books2read.com/u/dK5aX5) helps you grow into the role before you have the title. In his words: "Do not wait for a promotion to start producing. Produce first."`;

// Limits. The server checks them too, so a changed page cannot get round them.
export const MAX_LETTERS = 1000; // in one question
export const MAX_QUESTIONS = 20; // in one chat

export type Turn = { role: "user" | "assistant"; content: string };

// The only addresses the assistant can turn into a link.
export const LINKS: string[] = [
  SITE, SITE + "/#contact", SITE + "/books", SITE + "/mbegu-series", SITE + "/white-papers",
  SITE + "/white-papers/one-gap-is-enough", SITE + "/white-papers/give-the-hour-a-job",
  SITE + "/savings-book", SITE + "/tools", SITE + "/stories", SITE + "/stories/count-what-you-have",
  SITE + "/stories/the-call-about-cyclone-idai", SITE + "/stories/honde-valley-footbridge",
  SITE + "/stories/framing-worlds", SITE + "/videos", SITE + "/photos", SITE + "/privacy",
  "https://www.amazon.com/dp/B0HXY5JWBW", "https://www.amazon.com/dp/B0HY1QLZLX",
  "https://www.amazon.com/dp/B0HXYQ4WQG", "https://www.amazon.com/dp/B0HY1DPSKK",
  "https://www.amazon.com/dp/B0HMX3YXLW", "https://books2read.com/u/zpDynL",
  "https://www.amazon.com/dp/B0H1ZQHM7B", "https://www.amazon.com/dp/B0GYMVDH9L",
  "https://books2read.com/u/dK5aX5", "https://books2read.com/u/jKr7ND", "https://books2read.com/u/neZPNe",
  "https://books2read.com/u/7kMBVj", "https://books2read.com/u/K90qx5", "https://books2read.com/u/7kMPdR",
  "https://books2read.com/u/6Qyqk0", "https://www.amazon.com/dp/B0GYJLFNLV",
  "https://www.linkedin.com/in/lovemorenyatsine/", "https://findahelpline.com", SITE + "/privacy#assistant", SITE + "/zano",
];
