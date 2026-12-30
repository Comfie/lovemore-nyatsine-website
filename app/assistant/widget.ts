// The chat button and window. Plain page code, started by Assistant.tsx.
import { BY_LINK, EMAIL, GREETING, LABEL, LINKS, MAX_LETTERS, MAX_QUESTIONS, NAME, STARTERS, WORK, WORK_ANSWER, type Turn } from "./shared";

// Asks the server and hands over the answer as it is written.
// Resolves with the seal for the next question, or throws { code }.
export type Ask = (
  chat: { turns: Turn[]; seal: string },
  onText: (whole: string) => void,
  signal: AbortSignal,
) => Promise<{ answer: string; seal: string }>;

const PROBLEMS: Record<string, string> = {
  slow: "That was a lot of questions in a short time. Please wait ten minutes and try again.",
  busy: "The answer didn't come through. Please ask again in a moment.",
  refused: "I can't help with that one. Is there something about Lovemore's books or work I can help with?",
  resting: `${NAME} is resting for now. Please write to Lovemore at ${EMAIL}.`,
  bad: "Something went wrong with this chat. Please press Start again.",
  full: `This chat has reached its limit. Press Start again, or write to Lovemore at ${EMAIL}.`,
};
PROBLEMS.off = PROBLEMS.resting;

export const askServer: Ask = async (chat, onText, signal) => {
  const reply = await fetch("/api/assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(chat),
    signal,
  });
  if (!reply.ok || !reply.body) {
    const told = await reply.json().catch(() => null);
    throw { code: told?.error ?? (reply.status === 429 ? "slow" : "busy") };
  }
  const reader = reply.body.getReader();
  const letters = new TextDecoder(); // also works in the browsers inside older phone apps
  let answer = "";
  let rest = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) throw { code: "busy" };
    const lines = (rest + letters.decode(value, { stream: true })).split("\n");
    rest = lines.pop() ?? "";
    for (const line of lines) {
      const said = JSON.parse(line);
      if (said.error) throw { code: said.error };
      if (said.done) return { answer, seal: said.seal };
      answer += said.text;
      onText(answer);
    }
  }
};

const tidy = (url: string) => url.replace(/\/$/, "");
const approved = new Set(LINKS.map(tidy));

// Answers are drawn as text. Only bold, lists and approved links get any form.
function drawLine(parent: HTMLElement, text: string) {
  const pattern =
    /\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>)]+[^\s<>).,;:!?])|([\w.+-]+@[\w-]+\.[\w.-]*\w)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const [whole, bold, words, linked, bare, mail] = match;
    parent.append(text.slice(last, match.index));
    last = match.index + whole.length;
    if (bold) {
      const strong = document.createElement("strong");
      drawLine(strong, bold);
      parent.append(strong);
      continue;
    }
    const url = linked ?? bare;
    const shown = (words ?? bare ?? mail).replace(/\*\*/g, "");
    if (mail ? mail.toLowerCase() === EMAIL : approved.has(tidy(url))) {
      const link = document.createElement("a");
      link.href = mail ? `mailto:${EMAIL}` : url;
      if (!mail) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.textContent = shown;
      parent.append(link);
    } else parent.append(shown);
  }
  parent.append(text.slice(last));
}

// The AI sometimes misspells the address, so whatever it writes at this domain is shown as the real one.
const rightMail = (text: string) => text.replace(/[\w.+-]+@katalytic(?:[\w.-]*\w)?/gi, EMAIL);

function draw(place: HTMLElement, text: string) {
  place.replaceChildren();
  let list = null as HTMLElement | null;
  for (const raw of rightMail(text).split("\n")) {
    const line = raw.trim();
    if (!line) {
      list = null;
      continue;
    }
    const item = line.match(/^(?:([-*•])|(\d+)[.)])\s+(.*)/);
    if (item) {
      const tag = item[2] ? "OL" : "UL";
      if (list?.tagName !== tag) {
        list = document.createElement(tag);
        if (item[2]) (list as HTMLOListElement).start = Number(item[2]);
        place.append(list);
      }
      const row = document.createElement("li");
      drawLine(row, item[3]);
      list!.append(row);
    } else {
      list = null;
      const paragraph = document.createElement("p");
      drawLine(paragraph, line.replace(/^#+\s*/, ""));
      place.append(paragraph);
    }
  }
}

// Zano's mark: a seed (mbeu) sprouting out of a speech bubble.
const MARK = `<svg class="ask-mark" viewBox="0 0 200 210" aria-hidden="true"><g fill="currentColor"><path d="M119 68L136 68C162.51 68 184 89.4896 184 116L184 130C184 156.51 162.51 178 136 178L64 178C37.4896 178 16 156.51 16 130L16 116C16 89.4896 37.4896 68 64 68L83 68L83 84L65 84C46.7741 84 32 98.7741 32 117L32 129C32 147.226 46.7741 162 65 162L135 162C153.226 162 168 147.226 168 129L168 117C168 98.7741 153.226 84 135 84L119 84Z"/><path d="M42 160L42 204C62 200 80 190 92 170Z"/><path d="M101 104C118 103 132 114 131 129C130 145 114 154 97 152C80 150 69 139 71 125C73 112 86 105 101 104Z"/><path d="M94 120C96 92 96 72 89 52L98 47C106 70 107 92 106 120Z"/><path d="M93 54C94 26 120 6 162 8C160 42 132 65 93 54Z"/><path d="M94 58C68 62 46 50 42 26C70 24 90 36 94 58Z"/></g></svg>`;

const html = `
<button type="button" class="ask-open" aria-expanded="false" aria-controls="ask-window">${MARK}<b>Ask ${NAME} <span>${LABEL}</span></b></button>
<section class="ask-window" id="ask-window" role="dialog" aria-labelledby="ask-title ask-label" hidden>
  <header>
    ${MARK}
    <div><h2 id="ask-title">${NAME}</h2><p class="ask-label" id="ask-label">${LABEL}</p></div>
    <button type="button" class="ask-close" aria-label="Close the chat">Close</button>
  </header>
  <div class="ask-body" role="group" tabindex="0" aria-label="Chat and suggested questions">
    <div class="ask-log" role="log" aria-live="polite" aria-label="Chat"></div>
    <div class="ask-starters"></div>
  </div>
  <form>
    <div class="ask-row">
      <label class="sr-only" for="ask-box">Your question</label>
      <textarea id="ask-box" rows="1" maxlength="${MAX_LETTERS}" placeholder="Type your question"></textarea>
      <button type="submit" class="ask-send" disabled>Send</button>
    </div>
    <p class="ask-small">An AI answers here, not Lovemore, and it can make mistakes. Please keep private details out. <a href="/privacy#assistant">How this chat is used</a> <button type="button" class="ask-again">Start again</button></p>
  </form>
</section>`;

const STORE = "assistant-chat";

// Counts that a chat started, which opening question began it, and taps on "How can I work with Lovemore?".
// Nothing a visitor types is ever sent.
function count(...names: string[]) {
  try {
    const { gtag } = window as { gtag?: (...words: string[]) => void };
    for (const name of names) gtag?.("event", name);
  } catch {} // counting must never break the chat
}

// `page` is for Zano's own page: always open, with no button and nothing to close.
export function mountAssistant(root: HTMLElement, { page = false, ask = askServer }: { page?: boolean; ask?: Ask } = {}) {
  root.innerHTML = html;
  root.classList.toggle("ask-page", page);
  const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(name)!;
  const opener = find<HTMLButtonElement>(".ask-open");
  const panel = find(".ask-window");
  const body = find(".ask-body"); // the part that scrolls
  const log = find(".ask-log");
  const starters = find(".ask-starters");
  const box = find<HTMLTextAreaElement>("textarea");
  const send = find<HTMLButtonElement>(".ask-send");
  let chat: { turns: Turn[]; seal: string } = { turns: [], seal: "" };
  let now: AbortController | null = null;
  let told = false; // the answer to WORK was shown

  const wanted = page ? new URLSearchParams(location.search).get("ask") : null;
  const extra = wanted && Object.keys(BY_LINK).includes(wanted) ? BY_LINK[wanted] : null;
  const first = Object.keys(STARTERS)
    .map((name) => (extra?.instead === name ? wanted! : name))
    .sort((a, b) => Number(b === wanted) - Number(a === wanted));

  // A new chat starts at the top, so the greeting is never cut off on a phone.
  const down = () => (body.scrollTop = chat.turns.length || now ? body.scrollHeight : 0);
  const near = () => body.scrollHeight - body.scrollTop - body.clientHeight < 90;
  function add(kind: "visitor" | "answer" | "note", text: string) {
    const row = document.createElement("div");
    row.className = `ask-${kind}`;
    if (kind === "visitor") row.textContent = text;
    else draw(row, text);
    log.append(row);
    down();
    return row;
  }
  // Kept in this browser tab only, so the chat is still there on the next page.
  function keep() {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(chat));
    } catch {}
  }
  function grow() {
    box.style.height = "auto";
    if (box.scrollHeight) box.style.height = `${Math.min(box.scrollHeight + 2, 130)}px`;
    if (!now) send.disabled = !box.value.trim();
  }
  function busy(on: boolean) {
    send.textContent = on ? "Stop" : "Send";
    send.disabled = !on && !box.value.trim();
    starters.hidden = on || !starters.childElementCount;
  }
  // The questions to tap: all five at the start, then two after an answer to a tapped one.
  function offer(names: string[]) {
    starters.replaceChildren();
    for (const name of names) {
      const button = document.createElement("button");
      const words = STARTERS[name] ?? BY_LINK[name]?.words ?? WORK;
      button.type = "button";
      button.textContent = words;
      button.onclick = () => question(words, name);
      starters.append(button);
    }
  }
  function next(name?: string) {
    if (!name) return offer([]); // after a typed question, nothing is suggested
    const names = Object.keys(STARTERS);
    const at = names.indexOf(name) + 1;
    const asked = (words: string) => chat.turns.some((turn) => turn.content === words);
    const more = [...names.slice(at), ...names.slice(0, at)].find((one) => !asked(STARTERS[one]));
    offer([...(more ? [more] : []), ...(told ? [] : ["work"])]);
  }
  function restart() {
    now?.abort();
    now = null;
    chat = { turns: [], seal: "" };
    told = false;
    keep();
    log.replaceChildren();
    add("answer", GREETING);
    offer(first);
    busy(false);
  }
  async function question(words: string, opener?: string) {
    const text = words.trim().slice(0, MAX_LETTERS);
    if (!text || now) return;
    if (opener === "work") {
      add("visitor", WORK);
      told = true;
      next("work");
      add("answer", WORK_ANSWER);
      count("zano_work_with_me");
      return down();
    }
    if (chat.turns.length >= MAX_QUESTIONS * 2) {
      add("note", PROBLEMS.full);
      return;
    }
    const mine = (now = new AbortController());
    add("visitor", text);
    box.value = "";
    grow();
    busy(true);
    const row = add("answer", "Thinking...");
    row.classList.add("ask-wait");
    let got = "";
    const turns: Turn[] = [...chat.turns, { role: "user", content: text }];
    try {
      const { answer, seal } = await ask(
        { turns, seal: chat.seal },
        (whole) => {
          if (now !== mine) return;
          const follow = near();
          got = whole;
          row.classList.remove("ask-wait");
          draw(row, whole);
          if (follow) down();
        },
        mine.signal,
      );
      if (now !== mine) return;
      draw(row, answer);
      chat = { turns: [...turns, { role: "assistant", content: answer }], seal };
      keep();
      if (turns.length === 1) count("zano_chat_started", ...(opener ? [`zano_opener_${opener}`] : []));
    } catch (error) {
      if (now !== mine) return;
      const code = (error as { code?: string })?.code ?? "busy";
      if (!got || code === "refused") row.remove();
      // An answer that was cut off stays on the screen and out of the chat's memory.
      if (!mine.signal.aborted) add("note", PROBLEMS[code] ?? PROBLEMS.busy);
      if (code === "slow" || code === "busy") box.value ||= text;
    }
    row.classList.remove("ask-wait");
    const follow = near();
    now = null;
    grow();
    if (chat.turns.length === turns.length + 1) next(opener);
    busy(false);
    if (follow) down();
  }
  function show(open: boolean) {
    panel.hidden = !open;
    opener.hidden = open;
    opener.setAttribute("aria-expanded", String(open));
    if (open) {
      down();
      box.focus();
    } else opener.focus();
  }

  opener.onclick = () => show(true);
  find<HTMLButtonElement>(".ask-close").onclick = () => show(false);
  find<HTMLButtonElement>(".ask-again").onclick = () => {
    restart();
    box.focus();
  };
  panel.onkeydown = (event) => {
    if (event.key === "Escape" && !page) show(false);
  };
  box.oninput = grow;
  box.onkeydown = (event) => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    if (!now) question(box.value);
  };
  find<HTMLFormElement>("form").onsubmit = (event) => {
    event.preventDefault();
    if (now) now.abort();
    else question(box.value);
  };

  add("answer", GREETING);
  try {
    const old = JSON.parse(sessionStorage.getItem(STORE) ?? "null");
    if (Array.isArray(old?.turns) && old.turns.length && typeof old.seal === "string") {
      chat = old;
      for (const turn of chat.turns) add(turn.role === "user" ? "visitor" : "answer", turn.content);
    }
  } catch {}
  if (!chat.turns.length) offer(first);
  busy(false);
  if (page) {
    opener.hidden = true;
    panel.hidden = false;
    panel.setAttribute("role", "region");
    find(".ask-close").hidden = true;
    down();
  }
  return () => {
    now?.abort();
    now = null;
    root.replaceChildren();
  };
}
