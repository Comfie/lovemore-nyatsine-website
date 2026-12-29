import { choices, count, int, t, type Data, type Level, type Tool } from "./parts";

// Wording from Built for Brittle: the seven supports (page 12), the scales
// (page 35), the decision rules (page 15) and the moves (page 42).
const supports = [
  { name: "Currency", on: "Money that keeps its value and can be exchanged", sign: "Costs in one currency, sales in another", move: "Keep your promises in the money you earn", does: "Closes the gap between money owed and earned", chapter: "Chapter 4", grow: false },
  { name: "Rules and licences", on: "Permission to operate, and rules that stay put", sign: "A licence that one office can withdraw", move: "Earn the right to stay", does: "Keeps paper, rule and people in repair", chapter: "Chapter 5", grow: false },
  { name: "Power and transport", on: "Electricity, roads, ports, networks", sign: "Generators that run every day", move: "Build the missing link, or share it", does: "Gets the link, and shares the bill", chapter: "Chapter 6", grow: false },
  { name: "Trust and records", on: "Credit records, courts, identity, honest partners", sign: "Customers with sound businesses, but no records that a lender recognises", move: "Serve the people the system left out", does: "Finds another proof of trust", chapter: "Chapter 7", grow: true },
  { name: "Everyday services", on: "Payments, delivery and banking that customers need", sign: "Customers who want to buy and cannot pay", move: "Turn the gap into the product", does: "Sells what customers already do for themselves", chapter: "Chapter 8", grow: true },
  { name: "Capital", on: "Lenders and investors who stay", sign: "One lender or investor provides money that the business could not easily replace", move: "Buy what others are leaving, and stay", does: "Buys well from an owner who has to go", chapter: "Chapter 9", grow: true },
  { name: "Home market", on: "One country’s economy and politics", sign: "Most of the income depends on one country’s economy, policies and politics", move: "Stand on more than one floor", does: "Adds a market that breaks on a different day", chapter: "Chapter 10", grow: false },
  { name: "The one you could not lose", on: "The one customer, supplier or person you could not lose", sign: "You already know the name", move: "The first job is a second name", does: "", chapter: "Chapter 13", grow: false },
];
const scales = [
  { name: "Load", ask: "What would it cost us if this failed tomorrow?", options: ["Nothing we would notice", "Part of this year’s profit", "All of this year’s profit", "The owners’ own money in the business"] },
  { name: "Lock", ask: "Can we get out?", options: ["Nothing signed, and another option ready today", "We can switch, at a cost we could carry", "Only if someone else agrees", "Signed or borrowed for more than a year, with no exit"] },
  { name: "Lag", ask: "How long to move the weight?", options: ["Under a month", "One to three months", "Three to twelve months", "More than a year, or longer than our cash would last"] },
];
const bands: Record<"watch" | "loosen" | "shift", { name: string; level: Level; rule: string }> = {
  watch: { name: "Watch", level: "good", rule: "Look again in a year." },
  loosen: { name: "Loosen", level: "mid", rule: "Name an owner and a plan this quarter." },
  shift: { name: "Shift", level: "bad", rule: "Start this month, and sign nothing new that adds weight here." },
};
export const bandOf = (score: number) => bands[score >= 12 ? "shift" : score >= 6 ? "loosen" : "watch"];

// The eighth name is shorter here than in the book, which says "one internal dependency".
const shown = (i: number) => (i === 7 ? `${supports[i].name}` : supports[i].name);

type Cells = (number | null)[];
// Any zero makes the score zero. Otherwise an empty cell means no score yet.
export function scoreOf(cells: Cells): number | null {
  if (cells.includes(0)) return 0;
  return cells.includes(null) ? null : (cells as number[]).reduce((a, b) => a * b, 1);
}
export function readMap(a: Cells[]) {
  const ranked = a
    .map((cells, i) => ({ i, cells, score: scoreOf(cells) }))
    .filter((x): x is { i: number; cells: number[]; score: number } => x.score !== null)
    // Highest score first. If two are level, the shorter Lag goes first.
    .sort((x, y) => y.score - x.score || (x.cells[2] ?? 9) - (y.cells[2] ?? 9) || x.i - y.i);
  return {
    ranked,
    first: ranked[0],
    board: a.flatMap((c, i) => (c[0] === 3 ? [i] : [])),
    empty: a.flatMap((c, i) => (scoreOf(c) === null ? [i] : [])),
  };
}

const fills: Record<Level, [string, string]> = {
  none: ["#ffffff", "#0b1f3a"],
  good: ["#0b1f3a", "#ffffff"],
  mid: ["#d9a441", "#0b1f3a"],
  bad: ["#a63d20", "#ffffff"],
};
const list = (is: number[]) => is.map((i) => supports[i].name).join(", ");

export const loadMap: Tool = {
  slug: "load-map",
  name: "The Load Map",
  book: "built-for-brittle",
  question: "What could break under my business?",
  card: "Score seven outside supports and one inside, and see which to deal with first.",
  time: "About ten minutes",
  intro: [
    "Every business stands on outside supports that it does not own. A currency. A licence. A road. Somebody else’s trust.",
    "Score seven outside supports and one inside, and see where you are most exposed.",
  ],
  begin: "Score my business",
  full: "The full version, with a worked example and a two-hour workshop plan, is in chapter three.",
  limits: [
    "The score ranks. It helps leaders to decide where to start. It does not measure, so an 18 is not twice as bad as a 9, and it does not predict that a business will fail.",
    "I developed the Load Map for the book. It has not yet been tested on live companies.",
  ],
  team: [
    "Four people, one hour.",
    "Each person fills it in alone on their own phone, without talking. Then compare the scores, and talk only about the supports where people disagree.",
    "Do not let the most senior person speak first.",
  ],
  blank: () => ({ a: supports.map(() => [null, null, null]) }),
  valid: (d) =>
    Array.isArray(d?.a) &&
    d.a.length === supports.length &&
    d.a.every((c: unknown) => Array.isArray(c) && c.length === 3 && c.every((n) => n === null || int(n, 3))),
  // The invented food maker on pages 35 and 36.
  sample: () => ({ a: [[3, 3, 2], [2, 2, 1], [2, 2, 2], [1, 2, 1], [1, 1, 1], [2, 3, 2], [3, 2, 3], [2, 2, 2]] }),
  sampleNote: "An invented food maker, from the book.",
  steps: () => supports.length,
  ask(d, step) {
    const s = supports[step];
    const open = d.a[step].filter((n: number | null) => n === null).length;
    const last = step === supports.length - 1;
    return {
      where: step === 7 ? "One internal dependency" : `Outside support ${step + 1} of 7`,
      title: shown(step),
      html: `<p class="lead">${t(s.on)}</p><p class="sign"><b>${t("A usual sign of trouble")}</b> ${t(s.sign)}</p>${scales
        .map((q, k) =>
          choices(
            String(k),
            `<b>${q.name}</b> ${t(q.ask)}`,
            q.options.map((text, value) => ({ value, mark: value, text })),
            d.a[step][k],
          ),
        )
        .join("")}<p class="hint">${t("Leave a cell empty if you would be guessing, because an empty cell is a finding.")}</p>`,
      next: open ? `Leave ${open === 3 ? "this one" : count(open)} empty and go on` : last ? "See my map" : "Next support",
      ready: true,
    };
  },
  set(d, step, key, value) {
    d.a[step][Number(key)] = Number(value);
  },
  picture(d: Data, step) {
    const scores: (number | null)[] = d.a.map(scoreOf);
    const columns = scores
      .map((score, i) => {
        const level: Level = score === null ? "none" : bandOf(score).level;
        const [fill, ink] = fills[level];
        const x = i === 7 ? 312 : 14 + i * 41;
        return `<g${i === step ? ' class="on"' : ""}><rect x="${x}" y="60" width="33" height="118" rx="3" fill="${fill}"${level === "none" ? ' stroke="#8b94a3" stroke-width="1.5" stroke-dasharray="4 4"' : ""}/>${level === "bad" ? `<path d="M${x + 19} 61l-7 17 9 11-11 17 7 12" fill="none" stroke="#fff" stroke-width="2.5"/>` : ""}<text x="${x + 16.5}" y="164" text-anchor="middle" fill="${ink}" class="num">${score ?? ""}</text><text x="${x + 16.5}" y="199" text-anchor="middle" fill="#0b1f3a" class="key">${i + 1}</text></g>`;
      })
      .join("");
    const names = supports
      .map((s, i) => {
        const score = scores[i];
        return `<li${i === step ? ' class="on"' : ""}><b>${i + 1}</b><span>${t(shown(i))}</span><em>${score === null ? "" : `${score} ${bandOf(score).name}`}</em></li>`;
      })
      .join("");
    return `<div class="pic"><svg viewBox="0 0 360 206" role="img" aria-label="${t("Your business")}: seven outside supports, one internal dependency"><rect x="8" y="16" width="344" height="38" rx="5" fill="#0b1f3a"/><text x="180" y="41" text-anchor="middle" fill="#fff" class="slab">Your business</text>${columns}<path d="M4 181h298M308 181h42" stroke="#0b1f3a" stroke-width="2"/></svg><ol class="names">${names}</ol></div>`;
  },
  result(d) {
    const r = readMap(d.a);
    const rows = supports.map((s, i) => {
      const score = scoreOf(d.a[i]);
      const band = score === null ? null : bandOf(score);
      const cells = d.a[i].map((n: number | null, k: number) => `${scales[k].name} ${n ?? "?"}`).join(", ");
      return {
        name: shown(i),
        level: (band?.level ?? "none") as Level,
        label: band ? `${score}: ${band.name}` : "Empty cells",
        text: `${cells}`,
      };
    });
    const notes: string[] = [];
    if (r.board.length) notes.push(`Take to the board: ${list(r.board)}. Any Load of 3 goes to the board, whatever the total.`);
    if (r.empty.length) notes.push(`Find out first: ${list(r.empty)}. An empty cell is a finding.`);
    const monday = [
      { title: "Pull the contracts.", text: "Ask finance for the ten biggest payments the business must make each month, and the currency, permit or person each one depends on." },
      { title: "Count the cash days.", text: "Divide the cash you have by what you spend in a day. That number sets your Lag." },
    ];
    const first = r.first;
    const again = { title: "Score one support.", text: "Take the one that worries you most, and score it with two colleagues, each working alone first." };
    const msg = r.ranked.slice(0, 3).map((x) => `${supports[x.i].name}: ${x.score}, ${bandOf(x.score).name}`);
    if (r.empty.length) msg.push(`Still empty: ${list(r.empty)}`);
    if (!first || (first.score < 6 && r.empty.length)) {
      return {
        title: "Start with the empty cells",
        lead: first
          ? `The scores you have are low, but ${count(r.empty.length)} of the eight ${r.empty.length === 1 ? "is" : "are"} not scored yet.`
          : "You have no scores yet, and that is worth knowing.",
        rows,
        notes,
        firstTitle: "An empty cell is a finding.",
        firstText: ["Teams can argue about that for a year, and they can find Load, Lock and Lag in their own contracts by Friday."],
        monday: [...monday, again],
        message: msg,
      };
    }
    const s = supports[first.i];
    const band = bandOf(first.score);
    if (first.score < 6) {
      return {
        title: "Nothing here has to move this quarter",
        lead: `Your highest score is ${first.score}, for ${s.name}. That is ${band.name}: look again in a year.`,
        rows,
        notes,
        firstTitle: "Take weight off the worst one while things are calm.",
        firstText: ["No business in a brittle market can know when the next break will come. Every business can know what it is resting on."],
        monday: [...monday, again],
        message: msg,
      };
    }
    const level = r.ranked.filter((x) => x.score === first.score && x.i !== first.i).map((x) => x.i);
    return {
      title: first.i === 7 ? "Start with the one you could not lose" : `Start with ${s.name.toLowerCase()}`,
      lead: `It scores ${first.score} of 27: ${band.name}. ${band.rule}${level.length ? ` ${list(level)} ${level.length > 1 ? "have" : "has"} the same score. Work on one support at a time.` : ""}`,
      rows,
      notes,
      firstTitle: `${s.move}`,
      firstText:
        first.i === 7
          ? ["For the internal dependency, the first job is a second name, and chapter thirteen helps you to plan for the day you lose the first one."]
          : s.grow
            ? [`${s.does}.`, "This move turns the weakness into growth. Before that, take your weight off the support while things are calm."]
            : [`${s.does}.`],
      chapter: `${s.chapter} of the book is the one to read next.`,
      monday: first.score >= 12 ? [...monday, { title: "Stop one signature.", text: "If the score is 12 or more, hold the next contract that adds weight to it." }] : [...monday, again],
      message: msg,
    };
  },
};

