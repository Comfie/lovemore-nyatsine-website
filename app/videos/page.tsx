import type { Metadata } from "next";

const title = "Videos by Lovemore Nyatsine";
const description =
  "Short films from the books of Lovemore Nyatsine, executive, author and speaker.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/videos" },
  openGraph: {
    type: "website",
    url: "/videos",
    siteName: "Lovemore Nyatsine",
    title,
    description,
    images: [{ url: "/videos/dagga-boy-poster.jpg", alt: "Dagga Boy video" }],
  },
};

// To add a video: put the .mp4 and a cover image in public/videos/,
// then add one entry here. The newest video goes first.
const videos = [
  {
    slug: "dagga-boy",
    title: "Dagga Boy",
    text: "Most goals don't die at the finish. They die early, when your mind starts bargaining.",
    bookHref: "https://www.amazon.com/dp/B0GYJLFNLV",
    bookCta: "Get Dagga Boy on Amazon",
  },
];

export default function VideosPage() {
  return (
    <main className="site-shell">
      <div className="container stories-page papers-page">
        <div className="story-top">
          <a href="/" className="brand-mark">
            Lovemore Nyatsine
          </a>
          <a href="/" className="text-link">
            Back to the website
          </a>
        </div>
        <div className="section-heading">
          <h1>Short films from my books</h1>
        </div>
        <ul className="video-grid">
          {videos.map((video) => (
            <li key={video.slug} className="video-card">
              <video
                controls
                playsInline
                preload="none"
                poster={`/videos/${video.slug}-poster.jpg`}
                aria-label={`${video.title} video`}
              >
                <source src={`/videos/${video.slug}.mp4`} type="video/mp4" />
              </video>
              <div className="video-card-body">
                <strong>{video.title}</strong>
                <span>{video.text}</span>
                <a
                  href={video.bookHref}
                  className="text-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {video.bookCta}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
