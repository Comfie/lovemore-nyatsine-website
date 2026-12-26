import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How your email is used | Lovemore Nyatsine",
};

export default function PrivacyPage() {
  return (
    <main className="site-shell simple-page">
      <div className="container simple-page-inner">
        <a href="/" className="brand-mark">
          Lovemore Nyatsine
        </a>
        <h1>How your email is used</h1>
        <p>
          When you join the monthly letter, I collect your email address. I use
          it to send you the article you asked for and one letter a month.
        </p>
        <h2>Who keeps it</h2>
        <p>
          Lovemore Nyatsine, Harare, Zimbabwe, is responsible for your
          information. It is stored by Kit, the email service that sends the
          letters. Kit keeps it outside Zimbabwe. By joining, you agree to
          that. I do not sell it or share it with anyone else.
        </p>
        <h2 id="savings-book">The Reputation Savings Book</h2>
        <p>
          Your answers, your plan, and anything you type in the Reputation
          Savings Book stay in your own browser. They are not sent to me or
          kept by this website. If you email me your results, I use that email
          to reply to you. To remove your answers, press “Start a new book”.
        </p>
        <h2>Visits to this website</h2>
        <p>
          This website uses Google Analytics to count visits and see which
          pages people read. It does not tell me who you are.
        </p>
        <h2>Your choices</h2>
        <p>
          Giving your email is your choice. Without it, I cannot send you the
          article or the letter. Every letter has a link to leave the list,
          free of charge. You can also ask me to show you, correct, or delete
          what I hold, or object to receiving letters.
        </p>
        <p>
          Write to{" "}
          <a href="mailto:lovemore@katalyticconsulting.com" className="text-link">
            lovemore@katalyticconsulting.com
          </a>
          .
        </p>
        <a href="/" className="text-link">
          Back to the website
        </a>
      </div>
    </main>
  );
}
