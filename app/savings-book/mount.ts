import { content as C, type Moment, type Slot } from "./content";
import { bookHtml, escapeHtml, stamps } from "./markup";

type View = "start" | "ask" | "res";
type State = {
  view: View;
  moment: Moment | null;
  a: (number | null)[];
  step: number;
  done: string[];
  from: number | null;
  route: string | null;
  hope: string;
};

// Answers are kept in the visitor's own browser and nowhere else.
const KEY = "savings-book-1";
const COUNT = C.lines.length;

const blank = (): State => ({
  view: "start",
  moment: null,
  a: Array(COUNT).fill(null),
  step: 0,
  done: [],
  from: null,
  route: null,
  hope: "",
});

function load(): State {
  try {
    const old = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (Array.isArray(old?.a) && old.a.length === COUNT) {
      return { ...blank(), ...old };
    }
  } catch {
    // Saved answers can't be read, so start a new book.
  }
  return blank();
}

function readBook(answers: number[]) {
  const sums = C.parts.map((_, p) =>
    C.lines.reduce((sum, l, i) => sum + (l.p === p ? answers[i] : 0), 0),
  );
  const lo = sums.indexOf(Math.min(...sums));
  const hi = sums.indexOf(Math.max(...sums));
  const inLowest = (i: number) => Number(C.lines[i].p === lo);
  const all = C.lines.map((_, i) => i);
  // The first deposit is the emptiest line on the emptiest page,
  // the second is the next emptiest line anywhere.
  const first = [...all].sort(
    (x, y) => inLowest(y) - inLowest(x) || answers[x] - answers[y] || x - y,
  )[0];
  const second = all
    .filter((i) => i !== first)
    .sort(
      (x, y) => answers[x] - answers[y] || inLowest(y) - inLowest(x) || x - y,
    )[0];
  return {
    sums,
    lo,
    hi,
    first,
    second,
    full: sums.every((n) => n === 9),
    empty: sums.every((n) => n === 0),
    level: sums[lo] === sums[hi],
    top: sums.filter((n) => n === sums[hi]).length === 1,
  };
}
type Reading = ReturnType<typeof readBook>;

function makePlan(moment: Moment, r: Reading) {
  const used = new Set<number>();
  const spare = [...C.spare[moment]];
  const line = (slot: Slot) => {
    const key =
      slot === "first"
        ? C.lines[r.first].d
        : slot === "second"
          ? C.lines[r.second].d
          : slot;
    return typeof key === "string"
      ? { id: key, ...C.extra[key] }
      : { id: `d${key}`, d: key, text: C.plain[key] ?? C.list[key] };
  };
  const take = (slot: Slot) => {
    let item = line(slot);
    while (item.d && used.has(item.d) && spare.length) {
      item = line(spare.shift()!);
    }
    used.add(item.d);
    return item;
  };
  const personal = (slot: Slot) => slot === "first" || slot === "second";
  const steps = C.plans[moment].map(([name, slots]) => ({
    name,
    slots,
    items: [] as ReturnType<typeof line>[],
  }));
  // The two personal lines go in first, so nothing else can push them out.
  for (const wanted of [true, false]) {
    for (const step of steps) {
      step.slots.forEach((slot, i) => {
        if (personal(slot) === wanted) step.items[i] = take(slot);
      });
    }
  }
  return steps;
}

export function mountSavingsBook(root: HTMLElement) {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
    root.querySelector<T>(`#sb-${id}`)!;
  const events = new AbortController();
  const { signal } = events;
  let s = load();

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      // Private browsing can refuse this. The tool still works for this visit.
    }
  };
  const answers = () => s.a.map((n) => n ?? 0);
  const moment = () => s.moment ?? "role";
  const voice = () => (s.moment === "team" ? "we" : "me");
  const firstDeposit = (r: Reading) => (r.full ? 12 : C.lines[r.first].d);
  const route = () => C.routes.find((x) => x.id === s.route) ?? C.routes[0];

  function draw(fresh?: number) {
    $("start").hidden = s.view !== "start";
    $("ask").hidden = s.view !== "ask";
    $("res").hidden = s.view !== "res";
    if (s.view === "start") {
      $("startbook").innerHTML = bookHtml({ answers: s.a, today: new Date() });
    }
    if (s.view === "ask") {
      const line = C.lines[s.step];
      $("prog").innerHTML = C.lines
        .map((_, i) => `<i class="${i < s.step ? "d" : ""}"></i>`)
        .join("");
      $("where").textContent =
        `${C.parts[line.p].name}, ${s.step + 1} of ${COUNT}`;
      $("q").textContent = line[voice()];
      $("ans").innerHTML = C.answers
        .map(
          (text, i) =>
            `<button type="button" data-answer="${i}" aria-pressed="${s.a[s.step] === i}"><span>${text}</span>${stamps(i)}</button>`,
        )
        .join("");
      $("askbook").innerHTML = bookHtml({
        answers: s.a,
        team: s.moment === "team",
        current: s.step,
        fresh,
      });
    }
    if (s.view === "res") drawResult();
    save();
  }

  function drawResult() {
    const r = readBook(answers());
    const parts = C.parts;
    $("title").textContent = r.full
      ? "Your book is full. Spend some of it on someone else."
      : `Start with “${parts[r.lo].name}”`;
    $("lead").textContent = r.full
      ? "You answered “Always” to every line. Ask someone who works with you to fill it in about you, and compare."
      : r.empty
        ? "Nothing is stamped yet, and that is an honest place to start. One small deposit this week is enough."
        : r.level
          ? "Your four pages are level, so start at the front of the book."
          : (r.top ? `Your fullest page is “${parts[r.hi].name}”. ` : "") +
            "The emptiest page is where a small deposit will show soonest.";
    $("acc").innerHTML = parts
      .map((part, i) => {
        const label =
          !r.full && i === r.lo
            ? '<em class="lo">Start here</em>'
            : r.top && i === r.hi
              ? '<em class="hi">Fullest</em>'
              : "";
        return `<li><div><b>${part.name}</b>${label}</div>${stamps(r.sums[i], 9)}<p>${part[voice()]}</p></li>`;
      })
      .join("");

    const d = firstDeposit(r);
    $("dep").textContent = (C.lead[d] ? `${C.lead[d]} ` : "") + C.book[d];
    $("depfrom").textContent = `From The Room Before the Room, chapter ${d}.`;

    $("plantitle").textContent = {
      role: "Your first 90 days",
      next: "Your next 90 days",
      team: "Your team's next 90 days",
    }[moment()];
    const start = new Date(s.from ?? Date.now());
    const by = [7, 30, 60, 90].map((days) =>
      new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate() + days,
      ).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    );
    $("plan").innerHTML = makePlan(moment(), r)
      .map(
        (step, i) =>
          `<li><p class="by">By ${by[i]}</p><h3>${step.name}</h3>${step.items
            .map(
              (item) =>
                `<button type="button" class="do" data-do="${item.id}" aria-pressed="${s.done.includes(item.id)}"><i></i><span>${escapeHtml(item.text)}</span></button>`,
            )
            .join("")}</li>`,
      )
      .join("");

    s.route ??= (C.routes.find((x) => x.for.includes(moment())) ?? C.routes[0]).id;
    $("help").innerHTML = C.routes
      .map(
        (x) =>
          `<label><input type="radio" name="sb-route" value="${x.id}"${x.id === s.route ? " checked" : ""}><span><b>${x.title}</b><span>${x.text}</span></span></label>`,
      )
      .join("");
    const hope = $<HTMLTextAreaElement>("hope");
    if (hope.value !== s.hope) hope.value = s.hope;
    drawMessage();
  }

  function message() {
    const r = readBook(answers());
    const d = firstDeposit(r);
    const hope = s.hope.trim();
    return [
      "Hello Lovemore,",
      "",
      "I filled in the Reputation Savings Book on your website and would like to talk.",
      "",
      `What I need: ${route().title}`,
      `My moment: ${C.moments.find((m) => m.id === moment())!.short}`,
      ...(r.full
        ? ["My book: full on every page"]
        : [
            `Page to start with: ${C.parts[r.lo].name}`,
            ...(r.top ? [`Fullest page: ${C.parts[r.hi].name}`] : []),
          ]),
      `First deposit: ${C.plain[d] ?? C.list[d]}`,
      ...(hope ? [`What I hope for: ${hope}`] : []),
      "",
      "My name and the best way to reach me:",
    ].join("\n");
  }
  function drawMessage() {
    $("who").textContent = route().who;
    $("msg").textContent = message();
  }

  function go(view: View, focus?: string) {
    s.view = view;
    draw();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (focus) $(focus).focus({ preventScroll: true });
  }

  function answer(value: number) {
    const at = s.step;
    s.a[at] = value;
    if (at === COUNT - 1) {
      s.from ??= Date.now();
      go("res", "title");
      return;
    }
    s.step += 1;
    draw(at);
    $("q").focus({ preventScroll: true });
    if ($("q").getBoundingClientRect().top < 0) $("ask").scrollIntoView();
  }

  function copy() {
    const note = $("copied");
    const byHand = () => {
      getSelection()?.selectAllChildren($("msg"));
      note.textContent = "Select the message above and copy it.";
    };
    if (!navigator.clipboard) return byHand();
    navigator.clipboard.writeText(`To: ${C.email}\n\n${message()}`).then(() => {
      note.textContent = "Copied. Paste it into an email.";
    }, byHand);
  }

  const actions: Record<string, () => void> = {
    back() {
      if (!s.step) return go("start");
      s.step -= 1;
      draw();
      $("q").focus({ preventScroll: true });
    },
    edit() {
      s.step = 0;
      go("ask", "q");
    },
    fresh() {
      s = blank();
      go("start");
    },
    // The address is built only on the click, so answers never sit in a link
    // that visitor statistics could record.
    mail() {
      const subject = encodeURIComponent(
        `My savings book: ${route().title.toLowerCase()}`,
      );
      const body = encodeURIComponent(`${message()}\n`);
      window.location.href = `mailto:${C.email}?subject=${subject}&body=${body}`;
    },
    copy,
  };

  root.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>(
        "button",
      );
      if (!button) return;
      const { moment: picked, answer: value, do: item, act } = button.dataset;
      if (picked) {
        s.moment = picked as Moment;
        s.step = 0;
        s.route = null;
        go("ask", "q");
      } else if (value) {
        answer(Number(value));
      } else if (item) {
        const on = !s.done.includes(item);
        s.done = on ? [...s.done, item] : s.done.filter((x) => x !== item);
        button.setAttribute("aria-pressed", String(on));
        save();
      } else if (act) {
        actions[act]?.();
      }
    },
    { signal },
  );
  $("help").addEventListener(
    "change",
    (event) => {
      s.route = (event.target as HTMLInputElement).value;
      drawMessage();
      save();
    },
    { signal },
  );
  $("hope").addEventListener(
    "input",
    (event) => {
      s.hope = (event.target as HTMLTextAreaElement).value;
      drawMessage();
      save();
    },
    { signal },
  );

  draw();
  return () => events.abort();
}
