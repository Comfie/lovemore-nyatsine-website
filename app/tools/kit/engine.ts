import { esc, t, type Data, type Result, type Tool } from "./parts";

export type BookInfo = { title: string; cover: string; kindle: string; paperback: string };
type State = { view: "start" | "ask" | "res"; step: number; d: Data };

export const email = "lovemore@katalyticconsulting.com";

const picturePanel = (html: string, note = "") =>
  `${html}${note ? `<p class="cap">${t(note)}</p>` : ""}`;

// What the visitor sees before the page's script has started.
export function toolHtml(tool: Tool, book: BookInfo) {
  const buy = [
    book.kindle && `<a class="btn" href="${book.kindle}" target="_blank" rel="noreferrer">Kindle on Amazon</a>`,
    book.paperback && `<a class="btn g" href="${book.paperback}" target="_blank" rel="noreferrer">Paperback on Amazon</a>`,
  ].filter(Boolean);
  return `
<section class="band" data-id="start"><div class="in two">
  <div>
    <p class="from">${esc(tool.name)}</p>
    <h1>${t(tool.question)}</h1>
    ${tool.intro.map((x) => `<p class="lead">${t(x)}</p>`).join("")}
    <div data-id="extra">${tool.startExtra ? tool.startExtra(tool.blank()) : ""}</div>
    <div class="row"><button type="button" class="btn" data-act="begin">${t(tool.begin)}</button><span class="time">${t(tool.time)}</span></div>
    <p class="small">${t("Free, with no sign-up. Your answers stay on this device, and I do not see them unless you send them to me.")} <a href="/privacy#tools">${t("How this works")}</a></p>
  </div>
  <div>${picturePanel(tool.picture(tool.sample(), null), tool.sampleNote)}</div>
</div></section>
<section class="band" data-id="ask" hidden><div class="in two t">
  <div>
    <div class="prog" data-id="prog" aria-hidden="true"></div>
    <p class="soft" data-id="where"></p>
    <h1 data-id="q" tabindex="-1"></h1>
    <div data-id="form"></div>
    <div class="row foot"><button type="button" class="link" data-act="back">${t("Go back")}</button><button type="button" class="btn" data-act="next"></button></div>
  </div>
  <div class="stick" data-id="askpic"></div>
</div></section>
<div data-id="res" hidden>
  <section class="band paper"><div class="in two t">
    <div>
      <p class="from">${esc(tool.name)}</p>
      <h1 data-id="title" tabindex="-1"></h1>
      <p class="lead strong" data-id="lead"></p>
      <div data-id="notes"></div>
    </div>
    <div data-id="respic"></div>
  </div></section>
  <section class="band dark"><div class="in two t">
    <div><h2 data-id="first"></h2><div data-id="firsttext"></div></div>
    <div><h3 data-id="mondaytitle"></h3><ol class="steps" data-id="monday"></ol></div>
  </div></section>
  <section class="band"><div class="in two t">
    <div><h2>${t("Your answers, line by line")}</h2><ul class="acc" data-id="rows"></ul></div>
    <div class="side">
      <h2>${t("Do it with your team")}</h2>${tool.team.map((x) => `<p>${t(x)}</p>`).join("")}
      <h2>${t("Before you rely on it")}</h2>${tool.limits.map((x) => `<p>${t(x)}</p>`).join("")}
    </div>
  </div></section>
  <section class="band paper"><div class="in two t">
    <div class="book">
      <img src="${book.cover}" alt="${esc(`Front cover of ${book.title} by Lovemore Nyatsine`)}" width="800" height="1200" loading="lazy">
      <div><h2>${esc(book.title)}</h2><p>${t(tool.full)}</p><div class="row">${buy.length ? buy.join("") : `<span class="time">${t("The Amazon buttons go here on the day the book is out.")}</span>`}</div></div>
    </div>
    <div class="msg">
      <h3>${t("Send me your result")}</h3>
      <pre data-id="msg"></pre>
      <div class="row"><button type="button" class="btn" data-act="mail">${t("Open in my email")}</button><button type="button" class="btn g" data-act="copy">${t("Copy")}</button></div>
      <p class="small" data-id="copied" role="status">${t("It goes to lovemore@katalyticconsulting.com. Nothing is sent until you press send in your own email, so take out anything confidential first.")}</p>
    </div>
  </div></section>
  <div class="band end"><div class="in"><button type="button" class="link" data-act="edit">${t("Change my answers")}</button><button type="button" class="link" data-act="fresh">${t("Clear and start again")}</button></div></div>
</div>`;
}

export function mountTool(root: HTMLElement, tool: Tool, options: { sample?: boolean } = {}) {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
    root.querySelector<T>(`[data-id="${id}"]`)!;
  const next = root.querySelector<HTMLButtonElement>('[data-act="next"]')!;
  const events = new AbortController();
  const { signal } = events;
  // Answers are kept in the visitor's own browser and nowhere else.
  const key = `tool-${tool.slug}-1`;
  const blank = (): State => ({ view: "start", step: 0, d: tool.blank() });

  function load(): State {
    if (options.sample) return { view: "res", step: 0, d: tool.sample() };
    try {
      const old = JSON.parse(localStorage.getItem(key) ?? "null");
      if (old && ["start", "ask", "res"].includes(old.view) && tool.valid(old.d)) {
        const steps = tool.steps(old.d);
        const step = Number.isInteger(old.step) && old.step >= 0 && old.step < steps ? old.step : 0;
        const done = Array.from({ length: steps }, (_, i) => tool.ask(old.d, i).ready).every(Boolean);
        return { view: old.view === "res" && !done ? "ask" : old.view, step, d: old.d };
      }
    } catch {
      // Saved answers can't be read, so start again.
    }
    return blank();
  }
  let s = load();
  const save = () => {
    if (options.sample) return;
    try {
      localStorage.setItem(key, JSON.stringify(s));
    } catch {
      // Private browsing can refuse this. The tool still works for this visit.
    }
  };

  function drawLive() {
    const a = tool.ask(s.d, s.step);
    next.innerHTML = t(a.next);
    next.disabled = !a.ready;
    $("askpic").innerHTML = tool.picture(s.d, s.step);
  }
  function draw() {
    $("start").hidden = s.view !== "start";
    $("ask").hidden = s.view !== "ask";
    $("res").hidden = s.view !== "res";
    if (s.view === "start" && tool.startExtra) $("extra").innerHTML = tool.startExtra(s.d);
    if (s.view === "ask") {
      const a = tool.ask(s.d, s.step);
      const steps = tool.steps(s.d);
      $("prog").innerHTML =
        steps > 1 ? Array.from({ length: steps }, (_, i) => `<i${i <= s.step ? ' class="d"' : ""}></i>`).join("") : "";
      $("where").innerHTML = t(a.where);
      $("q").innerHTML = t(a.title);
      $("form").innerHTML = a.html;
      drawLive();
    }
    if (s.view === "res") drawResult(tool.result(s.d));
    save();
  }
  function drawResult(r: Result) {
    $("title").innerHTML = t(r.title);
    $("lead").innerHTML = t(r.lead);
    $("notes").innerHTML = r.notes.map((x) => `<p class="note">${t(x)}</p>`).join("");
    $("respic").innerHTML = tool.picture(s.d, null);
    $("first").innerHTML = t(r.firstTitle);
    $("firsttext").innerHTML =
      r.firstText.map((x) => `<p>${t(x)}</p>`).join("") + (r.chapter ? `<p class="chapter">${t(r.chapter)}</p>` : "");
    $("mondaytitle").innerHTML = t(tool.slug === "away-test" ? "Part two: ten working days" : "On Monday");
    $("monday").innerHTML = r.monday
      .map((x) => `<li><b>${t(x.title)}</b> ${t(x.text)}</li>`)
      .join("");
    $("rows").innerHTML = r.rows
      .map((x) => `<li><div><b>${t(x.name)}</b><em class="${x.level}">${t(x.label)}</em></div><p>${t(x.text)}</p></li>`)
      .join("");
    $("msg").textContent = message(r);
  }
  function message(r = tool.result(s.d)) {
    return [
      "Hello Lovemore,",
      "",
      `I used ${tool.name.replace(/^The/, "the")} on your website and would like to talk.`,
      "",
      `Result: ${r.title}`,
      ...r.message,
      "",
      "My name and the best way to reach me:",
    ].join("\n");
  }
  function go(view: State["view"], step = 0) {
    s.view = view;
    s.step = step;
    draw();
    root.scrollIntoView({ block: "start", behavior: "instant" });
    if (view !== "start") $(view === "ask" ? "q" : "title").focus({ preventScroll: true });
  }
  function copy() {
    const note = $("copied");
    const byHand = () => {
      getSelection()?.selectAllChildren($("msg"));
      note.textContent = "Select the message above and copy it.";
    };
    if (!navigator.clipboard) return byHand();
    navigator.clipboard.writeText(`To: ${email}\n\n${message()}`).then(() => {
      note.textContent = "Copied. Paste it into an email.";
    }, byHand);
  }
  const actions: Record<string, () => void> = {
    begin: () => go("ask"),
    next: () => {
      if (!tool.ask(s.d, s.step).ready) return;
      if (s.step + 1 < tool.steps(s.d)) go("ask", s.step + 1);
      else go("res");
    },
    back: () => (s.step ? go("ask", s.step - 1) : go("start")),
    edit: () => go("ask"),
    fresh: () => {
      s = blank();
      go("start");
    },
    // The address is built only on the click, so answers never sit in a link
    // that visitor statistics could record.
    mail: () => {
      const subject = encodeURIComponent(`My result: ${tool.name}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(`${message()}\n`)}`;
    },
    copy,
  };

  root.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>("button");
      if (!button) return;
      const { act, set, value } = button.dataset;
      if (act) actions[act]?.();
      else if (set) {
        const to = tool.set(s.d, s.step, set, value ?? "");
        if (typeof to !== "number") return;
        go("ask", to);
        if (set === "add") root.querySelector<HTMLInputElement>(`[data-key="n${s.d.items.length - 1}"]`)?.focus();
      }
    },
    { signal },
  );
  const onInput = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const name = input.dataset.key;
    if (name === undefined || (event.type === "input") !== (input.type === "text")) return;
    tool.set(s.d, s.step, name, input.value);
    if (s.view === "ask") drawLive();
    save();
  };
  root.addEventListener("input", onInput, { signal });
  root.addEventListener("change", onInput, { signal });
  root.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Enter" && (event.target as HTMLInputElement).type === "text") {
        event.preventDefault();
        if (s.view === "start") actions.begin();
        else if (!next.disabled) next.focus();
      }
    },
    { signal },
  );

  draw();
  return () => events.abort();
}

// The cards on the Tools page. Every tool gets the same card.
export type Card = { href: string; name: string; question: string; text: string; time: string; from: string; picture: string };

export const toolCard = (tool: Tool, bookTitle: string, href: string): Card => ({
  href,
  name: tool.name,
  question: tool.question,
  text: tool.card,
  time: tool.time,
  from: bookTitle,
  picture: tool.picture(tool.sample(), null),
});

export const cardsHtml = (cards: Card[]) =>
  `<ul class="tool-cards">${cards
    .map(
      (c) =>
        `<li><a href="${c.href}"><div class="tk shot" aria-hidden="true">${c.picture}</div><div class="tool-card-body"><h2>${t(c.question)}</h2><p>${t(c.text)}</p><small>${esc(c.name)}. ${t(c.time)}.<br>${t("From the book")} ${esc(c.from)}</small></div></a></li>`,
    )
    .join("")}</ul>`;

// The savings book keeps its own page and its own look. It gets the same card.
export const savingsCard = (href: string): Card => ({
  href,
  name: "Reputation Savings Book",
  question: "What is in your reputation savings book?",
  text: "Twelve short questions about your name, your work, and what people say when you are not in the room.",
  time: "About three minutes",
  from: "The Room Before the Room",
  picture: `<div class="pic"><p class="pic-t">Reputation Savings Book</p><ul class="pic-rows stamps">${(
    [["See the room", 6], ["Build the account", 8], ["Be ready", 3], ["Build beyond yourself", 6]] as [string, number][]
  )
    .map(([name, n]) => `<li><b>${name}</b><span class="marks">${Array.from({ length: 9 }, (_, i) => `<i${i < n ? ' class="f"' : ""}></i>`).join("")}</span></li>`)
    .join("")}</ul></div>`,
});
