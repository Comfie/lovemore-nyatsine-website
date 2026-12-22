import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Listen: The Room Before the Room | Lovemore Nyatsine",
  robots: { index: false },
};

const recording = "";

export default function ListenPage() {
  return (
    <main className="site-shell simple-page">
      <div className="container simple-page-inner">
        <a href="/" className="brand-mark">
          Lovemore Nyatsine
        </a>
        <div className="listen-cover">
          <Image
            src="/books/the-room-before-the-room.jpg"
            alt="Front cover of The Room Before the Room by Lovemore Nyatsine"
            fill
            sizes="240px"
          />
        </div>
        <h1>The room before the room</h1>
        <p>
          Thank you for joining me. Here is the opening of my book, read by me.
          It takes about seven minutes.
        </p>
        {recording ? (
          <audio controls src={recording} />
        ) : (
          <p className="listen-placeholder">The recording will play here.</p>
        )}
        <div className="book-card-links">
          <a
            href="https://www.amazon.com/dp/B0HMX3YXLW"
            className="button button-primary"
            target="_blank"
            rel="noreferrer"
          >
            Buy the paperback
          </a>
          <a href="/#contact" className="text-link">
            Invite me to speak
          </a>
        </div>
      </div>
    </main>
  );
}
