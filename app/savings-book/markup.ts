import { content, type Moment } from "./content";

export const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// A row of stamp spaces, with the first `count` of them stamped.
export function stamps(count: number, of = 3, fresh = false) {
  const spaces = Array.from({ length: of }, (_, i) =>
    i < count ? `<i class="f${fresh ? " new" : ""}"></i>` : "<i></i>",
  ).join("");
  return `<span class="st" role="img" aria-label="${count} of ${of} stamps">${spaces}</span>`;
}

function postmark(today: Date) {
  const day = today
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
    .toUpperCase();
  return `<svg class="mark" viewBox="0 0 160 160" aria-hidden="true"><defs><path id="sb-arc" d="M80 80m-55 0a55 55 0 1 1 110 0a55 55 0 1 1 -110 0"/></defs><g fill="none" stroke="currentColor"><circle cx="80" cy="80" r="74" stroke-width="4"/><circle cx="80" cy="80" r="46" stroke-width="2.5"/></g><g fill="currentColor" font-weight="700"><text font-size="17" letter-spacing="3.2"><textPath href="#sb-arc" startOffset="2">SAVINGS BANK · RUSAPE ·</textPath></text><text x="80" y="77" font-size="19" text-anchor="middle">${day}</text><text x="80" y="98" font-size="19" text-anchor="middle">${today.getFullYear()}</text></g></svg>`;
}

export function bookHtml(options: {
  answers: (number | null)[];
  team?: boolean;
  current?: number;
  fresh?: number;
  today?: Date;
}) {
  const { answers, team, current, fresh, today } = options;
  const tag = (text: string) =>
    team
      ? text
          .replace("What I bring", "What we bring")
          .replace(" me", " us")
          .replace(" my ", " our ")
      : text;
  const pages = content.parts
    .map((part, p) => {
      const lines = content.lines
        .map((line, i) =>
          line.p === p
            ? `<div class="ln${i === current ? " on" : ""}"><span>${escapeHtml(tag(line.tag))}</span>${stamps(answers[i] ?? 0, 3, fresh === i)}</div>`
            : "",
        )
        .join("");
      return `<h3>${part.name}</h3>${lines}`;
    })
    .join("");
  return `<div class="book"><div class="sheet"><header><b>Reputation Savings Book</b><span>Your name. Your work. Your echo.</span></header>${pages}${today ? postmark(today) : ""}</div></div>`;
}

export const momentsHtml = content.moments
  .map(
    (m: { id: Moment; title: string; text: string }) =>
      `<button type="button" data-moment="${m.id}"><b>${m.title}</b><span>${m.text}</span></button>`,
  )
  .join("");

export const bookUrl = "https://books2read.com/u/zpDynL";

// The whole tool. mount.ts fills in the parts that change.
export const toolHtml = `
<section class="band" id="sb-start"><div class="in two">
  <div>
    <h1>What is in your reputation savings book?</h1>
    <p class="lead">In the Rusape of my childhood, people kept Post Office savings books. You could not withdraw what you had never deposited. Reputation works exactly like that savings book.</p>
    <p class="lead strong">See what is in yours, and get a 90-day plan. It takes about three minutes. Which moment are you in?</p>
    <div class="pick">${momentsHtml}</div>
    <p class="small">It is free. Your answers stay on this device, and I do not see them unless you send them to me. <a href="/privacy#savings-book">How this works</a></p>
  </div>
  <div id="sb-startbook">${bookHtml({ answers: [] })}</div>
</div></section>

<section class="band" id="sb-ask" hidden><div class="in two t">
  <div>
    <div class="prog" id="sb-prog" aria-hidden="true"></div>
    <p class="soft" id="sb-where"></p>
    <h1 id="sb-q" tabindex="-1"></h1>
    <p class="soft hint">Answer the way the people around you would.</p>
    <div class="ans" id="sb-ans"></div>
    <button type="button" class="link" data-act="back">Go back</button>
  </div>
  <div id="sb-askbook"></div>
</div></section>

<div id="sb-res" hidden>
  <section class="band paper"><div class="in">
    <h1 id="sb-title" tabindex="-1"></h1>
    <p class="lead" id="sb-lead"></p>
    <ul class="acc" id="sb-acc"></ul>
    <p class="small">This is a mirror, not a test. It shows how you answered today, and compares you with nobody.</p>
  </div></section>
  <section class="band dark"><div class="in two">
    <h2>Make this deposit first</h2>
    <div><p class="big" id="sb-dep"></p>
    <p class="from"><span id="sb-depfrom"></span> <a href="${bookUrl}" target="_blank" rel="noreferrer">Get the e-book</a></p></div>
  </div></section>
  <section class="band"><div class="in">
    <h2 id="sb-plantitle"></h2>
    <p class="lead">Tap a line when it is done and it gets its stamp. Come back to this page on the same device to carry on.</p>
    <ol class="plan" id="sb-plan"></ol>
    <p class="year"><b>In one year:</b> Write your answer to the question: if my name came up in a room I wasn't in today, what would my work say about me? Date it. Seal it. Open it in one year.</p>
  </div></section>
  <section class="band paper"><div class="in two t">
    <div>
      <h2>Go through your book with me</h2>
      <p class="lead">Tell me what you need and I will read your book before we talk.</p>
      <div class="help" id="sb-help" role="radiogroup" aria-label="What you need"></div>
      <label class="fld" for="sb-hope">What do you hope your name will open for you in the next two years? <span class="soft">(if you like)</span></label>
      <textarea id="sb-hope" maxlength="400"></textarea>
    </div>
    <div class="msg">
      <dl><dt>Goes to</dt><dd id="sb-who"></dd><dt>Email</dt><dd>${content.email}</dd></dl>
      <pre id="sb-msg"></pre>
      <div class="row"><button type="button" class="btn" data-act="mail">Open in my email</button><button type="button" class="btn g" data-act="copy">Copy the message</button></div>
      <p class="small" id="sb-copied" role="status">Nothing is sent until you press send in your own email.</p>
    </div>
  </div></section>
  <div class="band end"><div class="in"><button type="button" class="link" data-act="edit">Change my answers</button><button type="button" class="link" data-act="fresh">Start a new book</button></div></div>
</div>`;
