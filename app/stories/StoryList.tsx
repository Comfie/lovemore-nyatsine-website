import Image from "next/image";
import { storyDate, type Story } from "./stories";

// featured: show the first story large, across the full width.
export function StoryList({
  stories,
  featured = false,
}: {
  stories: Story[];
  featured?: boolean;
}) {
  return (
    <ul className={featured ? "story-list story-list-featured" : "story-list"}>
      {stories.map((story) => (
        <li key={story.slug}>
          <a href={`/stories/${story.slug}`} className="story-card">
            <span className="story-card-photo">
              <Image
                src={`/stories/${story.slug}.jpg`}
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </span>
            <span className="story-card-body">
              <time dateTime={story.date}>{storyDate(story)}</time>
              <strong>{story.title}</strong>
              <span>{story.description}</span>
              <span className="text-link">Read the story</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
