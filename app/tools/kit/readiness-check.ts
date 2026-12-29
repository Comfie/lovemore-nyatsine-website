import { field, t, yesNo, type Data, type Tool } from "./parts";

// Wording from Prepare the Ground: the conditions (page 13) and the
// ten-minute check with its three decisions (pages 16 and 17).
const conditions = [
  { name: "Target", ask: "Which number should move, from what to what, and by when?", show: "One number, measured this month, with a goal and a date", without: "The tool is busy and nothing improves", chapter: 4 },
  { name: "Information", ask: "Is what the tool relies on correct, current and looked after by someone?", show: "One correct version of what the tool uses, and the name of its keeper", without: "It repeats old mistakes, faster", chapter: 5 },
  { name: "Work", ask: "Which steps will stop, shorten or move?", show: "A list of steps that will stop, shorten or move", without: "The new step is added on top of the old ones", chapter: 6 },
  { name: "People", ask: "Will they use it on a normal day, and do they know what it means for their jobs?", show: "The team helped to plan it and has been told what it means for their jobs", without: "It is ignored, or used badly", chapter: 7 },
  { name: "Control", ask: "Who checks its work, and who can stop it?", show: "A named person who can stop it, and a written rule for when", without: "A wrong answer reaches a customer", chapter: 8 },
  { name: "Return", ask: "What will be left after every cost?", show: "A comparison with the old way, with every cost taken off", without: "Hours are reported as if they were money", chapter: 9 },
];
export function decide(a: (string | null)[]) {
  if (a[0] === "no") return "stop" as const;
  return a.includes("no") ? ("prepare" as const) : ("start" as const);
}

export const readinessCheck: Tool = {
  slug: "readiness-check",
  name: "The Ten-Minute Readiness Check",
  book: "prepare-the-ground",
  question: "Is this use of AI ready for our money?",
  card: "Six yes or no questions about one use of AI.",
  time: "Ten minutes",
  intro: [
    "Take one use of AI that you already pay for, or that somebody wants to buy.",
    "Answer yes only if you can show a number, a name or a document.",
  ],
  begin: "Start the check",
  startExtra: (d) => field("use", "Which use of AI? (if you like)", d.use, 80, "For example: writing our quotations"),
  full: "Chapter three gives the full version, with scores and a filled page.",
  limits: [
    "Six good answers say that the business is ready to test. They are not a technical, legal or regulatory approval, and chapter three says who gives those.",
    "It is a working tool. Nobody has yet tested it across many companies, and it does not predict results.",
  ],
  team: ["Run the ten-minute check with its owner and two people who use it every day.", "Score each use, and never the company as a whole."],
  blank: () => ({ use: "", a: conditions.map(() => null) }),
  valid: (d) =>
    typeof d?.use === "string" &&
    d.use.length <= 80 &&
    Array.isArray(d.a) &&
    d.a.length === 6 &&
    d.a.every((x: unknown) => x === null || x === "yes" || x === "no"),
  // The invented building supplies company on page 17, with the four
  // answers that the page leaves out set to yes.
  sample: () => ({ use: "Writing our quotations", a: ["yes", "no", "yes", "yes", "yes", "yes"] }),
  sampleNote: "An invented building supplies company, after the book.",
  steps: () => 1,
  ask(d) {
    const open = d.a.filter((x: unknown) => x === null).length;
    return {
      where: d.use.trim() ? `One use of AI: ${d.use.trim()}` : "One use of AI",
      title: "Can you show it today?",
      html: `<p class="lead">${t("Answer yes only if you can show a number, a name or a document.")}</p>${conditions
        .map((c, i) => yesNo(String(i), `<b>${c.name}</b> ${t(c.ask)}`, `<b>${t("To say yes, show:")}</b> ${t(c.show)}`, d.a[i]))
        .join("")}`,
      next: open ? `${open} to go` : "See the decision",
      ready: !open,
    };
  },
  set(d, _step, key, value) {
    if (key === "use") d.use = value;
    else d.a[Number(key)] = value;
  },
  picture(d: Data) {
    const layers = conditions
      .map((c, i) => `<li class="${d.a[i] === "yes" ? "good" : d.a[i] === "no" ? "bad" : "none"}"><b>${c.name}</b><em>${d.a[i] === "yes" ? "Ready" : d.a[i] === "no" ? "Gap" : ""}</em></li>`)
      .join("");
    return `<div class="pic ground"><p class="load">${t(d.use.trim() || "One use of AI")}</p><ol>${layers}</ol></div>`;
  },
  result(d) {
    const what = decide(d.a);
    const gaps = conditions.filter((_, i) => d.a[i] === "no");
    const gap = gaps[0];
    const rows = conditions.map((c, i) => ({
      name: c.name,
      level: d.a[i] === "yes" ? ("good" as const) : ("bad" as const),
      label: d.a[i] === "yes" ? "Yes" : "Gap",
      text: d.a[i] === "yes" ? c.show : `Without it: ${c.without.charAt(0).toLowerCase()}${c.without.slice(1)}.`,
    }));
    const message = [
      ...(d.use.trim() ? [`The use of AI: ${d.use.trim()}`] : []),
      ...(gaps.length ? [`Gaps: ${gaps.map((g) => g.name).join(", ")}`] : []),
    ];
    const listUses = { title: "List every use of AI that the company pays for,", text: "with its owner and monthly cost. Ask finance to have it ready by Wednesday." };
    const base = { rows, notes: [], message };
    if (what === "start") {
      return {
        ...base,
        title: "Start",
        lead: "Test it with one team for ninety days.",
        firstTitle: "Six good answers say that the business is ready to test.",
        firstText: ["Before you begin, ask whether the technology can do it and whether you are allowed to do it. Chapter three has both questions, and five hard stops that no score can outvote."],
        chapter: "Chapter 10 of the book sets out the ninety-day test.",
        monday: [listUses, { title: "Choose one:", text: "the most expensive, or the one closest to your customers." }],
      };
    }
    return {
      ...base,
      title: what === "stop" ? "Stop" : "Prepare",
      lead: what === "stop" ? "Target is a no. There is nothing to manage yet." : `The first gap is ${gap.name.toLowerCase()}. Fix the first gap before you spend more.`,
      firstTitle: `${gap.ask}`,
      firstText: [`To turn this into a yes, show: ${gap.show.charAt(0).toLowerCase()}${gap.show.slice(1)}.`, "Strength in five areas does not make up for a gap in the sixth."],
      chapter: `Chapter ${gap.chapter} of the book is about ${gap.name.toLowerCase()}.`,
      monday: [
        what === "stop"
          ? { title: "Pause any use that has no target number", text: "until somebody gives it one." }
          : { title: "Take the first gap to the next management meeting,", text: "with one name and one date beside it." },
        listUses,
      ],
    };
  },
};
