// Everything people read in the Reputation Savings Book lives here,
// so the wording can change without touching the code.
// "book", "lead" and "list" are copied word for word from The Room Before the Room.
export type Moment = "role" | "next" | "team";
export type Slot = number | string;
type Line = { p: number; d: number; tag: string; me: string; we: string };
type Extra = { d: number; text: string };
type Route = {
  id: string;
  title: string;
  text: string;
  who: string;
  for: Moment[];
};

export const content: {
  moments: { id: Moment; title: string; text: string; short: string }[];
  answers: string[];
  parts: { name: string; me: string; we: string }[];
  lines: Line[];
  book: Record<number, string>;
  lead: Record<number, string>;
  list: Record<number, string>;
  plain: Record<number, string>;
  extra: Record<string, Extra>;
  plans: Record<Moment, [string, Slot[]][]>;
  spare: Record<Moment, number[]>;
  routes: Route[];
  email: string;
} = {
  moments: [
    { id: "role", title: "I am starting a new role", text: "Your first 90 days, one deposit at a time.", short: "Starting a new role" },
    { id: "next", title: "I want the next role", text: "Get your name ready before the decision is made.", short: "Going for the next role" },
    { id: "team", title: "I lead a team", text: "Fill it in for the team, or together with them.", short: "Leading a team" },
  ],
  answers: ["Not yet", "Sometimes", "Mostly", "Always"],
  parts: [
    { name: "See the room", me: "Knowing where decisions about you are really made, and who speaks for you there.", we: "Knowing where decisions about your team are really made, and who speaks for you there." },
    { name: "Build the account", me: "Keeping your word, and finishing work that nobody checks.", we: "Keeping the team's word, and finishing work that nobody checks." },
    { name: "Be ready", me: "Doing the preparation before the door opens.", we: "Doing the preparation before the door opens." },
    { name: "Build beyond yourself", me: "Closing what you start, and lifting other people's names.", we: "Closing what you start, and lifting other people's names." },
  ],
  // d = the deposit (and chapter) in the book that this statement comes from
  lines: [
    { p: 0, d: 1, tag: "Who speaks for me", me: "I know who speaks for me when I am not in the room.", we: "We know who speaks for our team when we are not in the room." },
    { p: 0, d: 2, tag: "How my emails read", me: "I read my emails as if they could be quoted in a room deciding my future.", we: "Our emails and reports would help us if they were read out in a room deciding our future." },
    { p: 0, d: 4, tag: "What I bring", me: "If I missed two meetings, people would notice what was missing.", we: "If our team missed two meetings, people would notice what was missing." },
    { p: 1, d: 6, tag: "Small promises", me: "If I say Thursday, it is Thursday.", we: "If we say Thursday, it is Thursday." },
    { p: 1, d: 7, tag: "One steady habit", me: "I have one good work habit that survives my worst weeks.", we: "We have one good team habit that survives our worst weeks." },
    { p: 1, d: 8, tag: "Work nobody checks", me: "I finish the parts of my work that nobody will ever check.", we: "We finish the parts of our work that nobody will ever check." },
    { p: 2, d: 9, tag: "A case, not a complaint", me: "When something is wrong, I bring facts and one clear request, not a complaint.", we: "When something is wrong, we bring facts and one clear request, not a complaint." },
    { p: 2, d: 10, tag: "The hard questions", me: "Before a big meeting, I find the hardest questions and get the answers.", we: "Before a big meeting, we find the hardest questions and get the answers." },
    { p: 2, d: 11, tag: "The one number", me: "I can name the one number my leadership loses sleep over.", we: "Everyone on the team can name the one number our leadership loses sleep over." },
    { p: 3, d: 12, tag: "Absent colleagues", me: "I praise people by name when they are not there to hear it.", we: "We praise people by name when they are not there to hear it." },
    { p: 3, d: 13, tag: "Open loops", me: "I close what I start, or I say openly that I can't.", we: "We close what we start, or we say openly that we can't." },
    { p: 3, d: 15, tag: "Planting for later", me: "I am building up someone who cannot pay me back.", we: "We are building up someone who cannot pay us back." },
  ],
  // The full deposit from the chapter, word for word.
  book: {
    1: "Today, trace one opportunity in your life back to its first room. Write down who spoke for you there, and what they must have said. Then thank one of them.",
    2: "Before you send your next three emails, read each one and ask: if this were quoted in a room deciding my future, would it help me or hurt me? Edit accordingly.",
    4: "At your next meeting, arrive with one contribution so well prepared that the discussion would be poorer without it.",
    6: "Keep one promise this week with unreasonable precision: the exact thing, at the exact time, without being reminded. Then do it again next week.",
    7: "Choose one professional habit small enough to survive your worst week: one prepared question per meeting, one loop closed per day. Hold it for ninety days before you judge it.",
    8: "Take one piece of work you have already finished and finish it properly: the documentation nobody asked for, the labelling, the loose ends.",
    9: "Somewhere in your life is a case you have been complaining about instead of building. Choose it. Write the facts, the objection you must answer before it is raised, the shared principle at stake, and the one specific request.",
    10: "Before your next high-stakes moment, write down the three hardest questions the room could ask you. Then go and get the answers.",
    11: "This week, find the one number your leadership loses sleep over. Learn what moves it and write one sentence connecting your daily work to it.",
    12: "This week, in one conversation, praise an absent person specifically and by name to someone with influence over their path.",
    13: "Not your backlog; that ambition collapses by Thursday. One. Today. The oldest debt or the smallest, it does not matter.",
    15: "Name one thing you are building that cannot possibly pay you back within five years: a person, a standard, a body of work.",
  },
  lead: { 13: "Close one loop." }, // book words that sit just before the extract above
  // Short forms from "The Sixteen Deposits", word for word.
  list: {
    1: "Trace one opportunity back to its first room, and thank someone who spoke for you there.",
    2: "Read your next three emails as evidence, and edit them accordingly.",
    3: "Name the biggest withdrawal you hope to make, and start funding the account.",
    4: "Bring one contribution so well prepared the table would miss it.",
    5: "Audit your name, your work and your echo.",
    6: "Keep one promise with unreasonable precision.",
    7: "Choose one habit small enough to survive your worst week, and hold it for ninety days.",
    8: "Sand the back panel of one finished piece of work.",
    9: "Build the case you have been complaining about.",
    10: "Write the three hardest questions the room could ask, then go and get the answers.",
    11: "Learn the one number your leadership loses sleep over.",
    12: "Spend your voice on an absent colleague's name.",
    13: "Close one loop tonight.",
    14: "Write the one sentence you want said about you, and sit for that portrait.",
    15: "Plant one thing that cannot pay you back within five years.",
  },
  // Plainer wording for deposits that only make sense once you have read the chapter.
  plain: {
    1: "Think of one door that opened for you. Work out who spoke for you, and thank them.",
    2: "Read your next three emails as if they could be quoted, and edit them.",
    3: "Write down the one thing you most want your name to win you in the next two years.",
    8: "Take one finished piece of work and finish it properly: the notes, the labels, the loose ends.",
    12: "Praise a colleague by name, to someone senior, when that colleague is not there.",
    14: "Write the one sentence you want people to say about you.",
  },
  // New wording for plan lines the book's list does not cover.
  extra: {
    loops: { d: 13, text: "Close one loop every day this week." },
    ask: { d: 5, text: "Ask two people you trust for the word that follows your name around the building." },
    askteam: { d: 5, text: "Ask two teams you serve for the one word they use about yours." },
    again: { d: 0, text: "Fill in the book again, together, and compare the two." },
  },
  // "first" and "second" are the two emptiest lines in the person's book.
  plans: {
    role: [["Arrive", ["first", "loops"]], ["Learn the room", [11, 6]], ["Bring something", [4, "second"]], ["Check your echo", ["ask", 10]]],
    next: [["Name it", ["first", 3]], ["Find who speaks for you", [1, 6]], ["Build the case", [9, "second"]], ["Be ready", [10, "ask"]]],
    team: [["Start small", ["first", "loops"]], ["Agree what counts", [11, 6]], ["Finish properly", [8, "second"]], ["Look again", ["askteam", "again"]]],
  },
  // Lines used when a deposit would appear twice in one plan.
  spare: { role: [12, 14, 2, 7, 1, 8], next: [14, 2, 8, 7, 12, 4], team: [7, 12, 9, 4, 2, 14] },
  // Who each request goes to. Today it is always Lovemore. Another consultant can be named here later.
  routes: [
    { id: "coach", title: "Coaching, one to one", text: "Work on your own direction and next step.", who: "Lovemore Nyatsine, leadership coach", for: ["role", "next"] },
    { id: "team", title: "A workshop for my team", text: "We fill in the book together and agree a plan.", who: "Lovemore Nyatsine, speaker and facilitator", for: ["team"] },
    { id: "firm", title: "Help with a business problem", text: "Turn a plan that is stuck into clear steps.", who: "Lovemore Nyatsine, strategy consultant", for: [] },
  ],
  email: "lovemore@katalyticconsulting.com",
};
