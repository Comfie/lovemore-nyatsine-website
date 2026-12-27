import type { Metadata } from "next";
import Image from "next/image";

const title = "Photos of Lovemore Nyatsine";
const description =
  "Lovemore Nyatsine on stage and on the road: speaking, running and in the mountains.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/photos" },
  openGraph: {
    type: "website",
    url: "/photos",
    siteName: "Lovemore Nyatsine",
    title,
    description,
    images: [
      {
        url: "/photos/life-podium.jpg",
        width: 1100,
        height: 907,
        alt: "Lovemore Nyatsine speaking at a podium",
      },
    ],
  },
};

const photos = [
  {
    src: "/photos/life-podium.jpg",
    alt: "Lovemore Nyatsine speaking at a podium",
    width: 1100,
    height: 907,
  },
  {
    src: "/photos/life-sunrise.jpg",
    alt: "Lovemore Nyatsine hiking above a lake at sunrise",
    width: 1000,
    height: 1333,
  },
  {
    src: "/photos/life-jump.jpg",
    alt: "Lovemore Nyatsine jumping for joy during a road run",
    width: 1300,
    height: 867,
    credit: "Serve Impact",
  },
  {
    src: "/photos/life-tuxedo.jpg",
    alt: "Lovemore Nyatsine on stage in a black tuxedo, holding a microphone",
    width: 1000,
    height: 1199,
  },
  {
    src: "/photos/life-road.jpg",
    alt: "Lovemore Nyatsine smiling on a morning run",
    width: 1100,
    height: 766,
  },
  {
    src: "/photos/life-mountain.jpg",
    alt: "Lovemore Nyatsine on a mountain in running gear",
    width: 1000,
    height: 1333,
  },
  {
    src: "/photos/life-jacket.jpg",
    alt: "Lovemore Nyatsine in a tan leather jacket",
    width: 558,
    height: 623,
  },
];

export default function PhotosPage() {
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
          <h1>On stage and on the road</h1>
        </div>
        <ul className="photo-wall">
          {photos.map((photo) => (
            <li key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 767px) 100vw, 380px"
              />
              {photo.credit && <span>Photo: {photo.credit}</span>}
            </li>
          ))}
        </ul>
      </div>

      <section className="proof">
        <div className="container">
          <figure className="proof-quote">
            <blockquote>
              “No briefing. No plan. Just a question, and a decision.”
            </blockquote>
            <figcaption>
              On being asked to lead my company’s response on the ground to
              Cyclone Idai, March 2019
            </figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
