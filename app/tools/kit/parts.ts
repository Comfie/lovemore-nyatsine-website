// Shared pieces for the book tools: types, small helpers and the four colours.
export type Data = Record<string, any>;
export type Level = "good" | "mid" | "bad" | "none";
export type Row = { name: string; level: Level; label: string; text: string };
export type Step = { title: string; text: string };

export type Ask = {
  where: string;
  title: string;
  html: string;
  next: string;
  ready: boolean;
  skip?: string;
};

export type Result = {
  title: string;
  lead: string;
  rows: Row[];
  notes: string[];
  firstTitle: string;
  firstText: string[];
  chapter?: string;
  monday: Step[];
  message: string[];
};

export type Tool = {
  slug: string;
  name: string;
  // The book's slug, as in mbegu-series/books.ts.
  book: string;
  question: string;
  card: string;
  time: string;
  intro: string[];
  begin: string;
  startExtra?: (d: Data) => string;
  full: string;
  limits: string[];
  team: string[];
  blank: () => Data;
  valid: (d: any) => boolean;
  sample: () => Data;
  steps: (d: Data) => number;
  ask: (d: Data, step: number) => Ask;
  // Gives back the step to show when a link changes the form itself.
  set: (d: Data, step: number, key: string, value: string) => number | void;
  picture: (d: Data, step: number | null) => string;
  sampleNote: string;
  result: (d: Data) => Result;
};

export const esc = (text: unknown) =>
  String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const t = (text: string) => esc(text);

export const count = (n: number) =>
  ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] ?? String(n);

export const int = (v: unknown, max: number) =>
  Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;

export type Option = { value: string | number; mark?: string | number; text: string; sub?: string };

// One question with tap-sized answers.
export function choices(
  key: string,
  legend: string,
  options: Option[],
  picked: unknown,
  extra: { help?: string; kind?: "row" | "yes" } = {},
) {
  const items = options
    .map(
      (o) =>
        `<label><input type="radio" name="tk-${key}" data-key="${key}" value="${o.value}"${String(picked) === String(o.value) ? " checked" : ""}><span class="o">${o.mark === undefined ? "" : `<b>${o.mark}</b>`}<span>${t(o.text)}${o.sub ? `<small>${t(o.sub)}</small>` : ""}</span></span></label>`,
    )
    .join("");
  return `<fieldset class="q ${extra.kind ?? "row"}"><legend>${legend}</legend>${extra.help ? `<p class="help">${extra.help}</p>` : ""}<div>${items}</div></fieldset>`;
}

export const yesNo = (key: string, legend: string, help: string, picked: unknown) =>
  choices(key, legend, [{ value: "yes", text: "Yes" }, { value: "no", text: "No" }], picked, {
    help,
    kind: "yes",
  });

export const field = (key: string, label: string, value: string, max: number, hint = "") =>
  `<label class="fld"><span>${t(label)}</span>${hint ? `<small>${t(hint)}</small>` : ""}<input type="text" data-key="${key}" maxlength="${max}" value="${esc(value)}" autocomplete="off"></label>`;

// A picture made of rows: a name, a row of marks and a figure at the end.
export function rowsPicture(
  title: string,
  rows: { name: string; level: Level; marks: string; end: string; on?: boolean }[],
) {
  return `<div class="pic"><p class="pic-t">${t(title)}</p><ul class="pic-rows">${rows
    .map(
      (r) =>
        `<li class="${r.level}${r.on ? " on" : ""}"><b>${esc(r.name)}</b><span class="marks">${r.marks}</span><em>${esc(r.end)}</em></li>`,
    )
    .join("")}</ul></div>`;
}
