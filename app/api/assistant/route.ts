import { createHmac, timingSafeEqual } from "node:crypto";
import Anthropic from "@anthropic-ai/sdk";
import { EMAIL, GREETING, MAX_LETTERS, MAX_QUESTIONS, type Turn, PROMOTION_BOOKS } from "../../assistant/shared";

// Answers the chat on the website. Three settings in Vercel switch it on:
//   ASSISTANT_ON       yes, or anything else for off
//   ANTHROPIC_API_KEY  the key of the AI account. Never put it in this repository.
//   ZANO_INSTRUCTIONS  what the assistant knows and how it answers, as plain text.
//                      Paste a new version there when a book or paper comes out.
// Optional: ASSISTANT_MODEL, to try another Claude model.
// The monthly spending limit is set in the AI account, where this code cannot change it.

export const maxDuration = 60;

const MAX_BODY = 90_000;
const WINDOW = 10 * 60_000; // ten minutes
const PER_VISITOR = 60; // questions in that time. Phone networks put many people behind one address.
const seen = new Map<string, number[]>();

// A second fence behind the rate limit in Vercel's firewall. It lives in memory,
// forgets quickly, and each copy of the server counts on its own.
function tooMany(ip: string, now: number) {
  for (const [key, times] of seen) if (times[times.length - 1] < now - WINDOW) seen.delete(key);
  const times = (seen.get(ip) ?? []).filter((time) => time > now - WINDOW);
  if (times.length >= PER_VISITOR) return true;
  seen.set(ip, [...times, now]);
  return false;
}

// Each answer goes out with a seal over the whole chat. The next question must
// bring it back, so nobody can send words the assistant never said.
const seal = (turns: Turn[], key: string) =>
  createHmac("sha256", `assistant-chat:${key}`).update(JSON.stringify(turns)).digest("base64url");

function sealed(turns: Turn[], given: unknown, key: string) {
  if (!turns.length) return true;
  const a = Buffer.from(seal(turns, key));
  const b = Buffer.from(typeof given === "string" ? given : "");
  return a.length === b.length && timingSafeEqual(a, b);
}

function read(value: unknown): { turns: Turn[]; given: unknown } | null {
  const { turns, seal: given } = (value ?? {}) as { turns?: unknown; seal?: unknown };
  if (!Array.isArray(turns) || turns.length % 2 !== 1 || turns.length > MAX_QUESTIONS * 2 - 1) return null;
  const good: Turn[] = [];
  for (const [index, turn] of turns.entries()) {
    const role = index % 2 ? "assistant" : "user";
    if (turn?.role !== role || typeof turn.content !== "string" || !turn.content.trim()) return null;
    if (role === "user" && turn.content.length > MAX_LETTERS) return null;
    good.push({ role, content: turn.content });
  }
  return { turns: good, given };
}

const no = (code: string, status: number) => Response.json({ error: code }, { status });

// "resting": the monthly limit is reached, or the account needs Lovemore's attention.
function reason(error: unknown) {
  if (error instanceof Anthropic.RateLimitError)
    return /usage limits/i.test(error.message) ? "resting" : "busy";
  if (error instanceof Anthropic.APIConnectionError) return "busy";
  if (error instanceof Anthropic.APIError && error.status && error.status < 500) return "resting";
  return "busy";
}

export async function POST(request: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  const instructions = process.env.ZANO_INSTRUCTIONS?.trim();
  if (process.env.ASSISTANT_ON !== "yes" || !key || !instructions) return no("off", 503);

  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) return no("bad", 403);
  if (tooMany(request.headers.get("x-real-ip") ?? "unknown", Date.now())) return no("slow", 429);

  const text = await request.text();
  if (text.length > MAX_BODY) return no("bad", 413);
  let asked: ReturnType<typeof read> = null;
  try {
    asked = read(JSON.parse(text));
  } catch {}
  if (!asked || !sealed(asked.turns.slice(0, -1), asked.given, key)) return no("bad", 400);
  const { turns } = asked;

  const client = new Anthropic({ apiKey: key, maxRetries: 1, timeout: 50_000 });
  const abort = new AbortController();
  request.signal.addEventListener("abort", () => abort.abort());

  const lines = new ReadableStream<Uint8Array>({
    async start(out) {
      const say = (line: object) => out.enqueue(new TextEncoder().encode(JSON.stringify(line) + "\n"));
      try {
        const stream = client.beta.messages.stream(
          {
            model: process.env.ASSISTANT_MODEL || "claude-sonnet-5-6",
            max_tokens: 2000,
            output_config: { effort: "low" },
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            system: [
              { type: "text", text: instructions, cache_control: { type: "ephemeral" } },
              { type: "text", text: `Lovemore's only email address is ${EMAIL}. Write it exactly like that, and never write any other.` },
              { type: "text", text: `When a visitor asks how to be promoted, or which book helps with a promotion, give one or two practical steps first. Then end with this paragraph, word for word, once in a chat, and name no other book:\n\n${PROMOTION_BOOKS}` },
            ],
            messages: [{ role: "user", content: "(A visitor opens the chat.)" }, { role: "assistant", content: GREETING }, ...turns],
          },
          { signal: abort.signal },
        );
        let answer = "";
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            answer += event.delta.text;
            say({ text: event.delta.text });
          }
        }
        const { stop_reason } = await stream.finalMessage();
        if (stop_reason === "refusal" || !answer.trim()) say({ error: "refused" });
        else say({ done: true, seal: seal([...turns, { role: "assistant", content: answer }], key) });
      } catch (error) {
        if (!abort.signal.aborted) {
          // The kind of error only. What people type is never written to a log.
          console.error("assistant", error instanceof Anthropic.APIError ? `${error.status} ${error.name}` : "failed");
          say({ error: reason(error) });
        }
      }
      try {
        out.close();
      } catch {}
    },
    cancel() {
      abort.abort();
    },
  });
  return new Response(lines, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
  });
}
