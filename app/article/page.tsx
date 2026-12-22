import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Five questions before your next big plan | Lovemore Nyatsine",
  robots: { index: false },
};

const questions = [
  {
    title: "Can everyone say it in one sentence?",
    text: "Ask three people at three levels to tell you the strategy without looking at the slides. If you hear three different answers, you do not have a strategy yet. You have a document.",
  },
  {
    title: "What will we stop doing?",
    text: "Every new priority needs time, and time comes from somewhere. If nothing leaves the list, it comes from evenings, weekends and health. Name what stops, and say it out loud, so people believe you.",
  },
  {
    title: "Who owns the first step?",
    text: "Not a department. One name, one step, one date. Big plans move when a small thing happens this week.",
  },
  {
    title: "How will we know someone is struggling?",
    text: "People rarely announce that they are running out of strength. They go quiet. They miss small things. Decide now who will notice, and what you will do when they do.",
  },
  {
    title: "When will we rest?",
    text: "Endurance runners plan their recovery before the race, not after they break down. Put the pause in the calendar while you are still fresh. A team that recovers can go again.",
  },
];

export default function ArticlePage() {
  return (
    <main className="site-shell simple-page">
      <article className="container simple-page-inner">
        <a href="/" className="brand-mark">
          Lovemore Nyatsine
        </a>
        <h1>Five questions before your next big plan</h1>
        <p>
          Most strategies do not fail in the boardroom. They fail on an ordinary
          Wednesday, when a tired person has eleven priorities and no idea which
          one matters.
        </p>
        <p>
          The plan may be good. The people may be good. But nobody asked what
          the plan would cost the people who have to carry it.
        </p>
        <p>
          Before you launch the next one, sit down with your team and ask five
          questions.
        </p>
        {questions.map((question, index) => (
          <section key={question.title}>
            <h2>
              {index + 1}. {question.title}
            </h2>
            <p>{question.text}</p>
          </section>
        ))}
        <p>
          If you can answer all five, you are ready to start. If you cannot, you
          have found your real first task, and it was cheaper to find it today.
        </p>
        <p>
          Results matter. So do the people who deliver them. You do not have to
          choose.
        </p>
        <p className="article-try">
          <strong>Try this today:</strong> take question two into your next
          meeting. Ask only that, then wait.
        </p>
        <p>Lovemore Nyatsine</p>
        <div className="book-card-links">
          <a href="/#books" className="text-link">
            See the books
          </a>
          <a href="/#contact" className="text-link">
            Invite me to speak
          </a>
        </div>
      </article>
    </main>
  );
}
