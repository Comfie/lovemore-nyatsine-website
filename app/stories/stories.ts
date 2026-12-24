export type Story = {
  slug: string;
  title: string;
  searchTitle: string;
  description: string;
  date: string;
  alt: string;
  width: number;
  height: number;
  topics: string[];
  linkedin?: string;
  body: string[];
};

// To add a story: put two pictures in public/stories/, <slug>.jpg (the full
// picture) and <slug>-share.jpg (1200 x 630, shown when the link is shared),
// then add one entry here. The newest story goes first. The home page, the
// Stories page, the story's own page and the sitemap all read from this list.
//
// title: the heading people see.
// searchTitle and description: what Google shows. Keep the title under about
//   60 characters and the description under about 155.
// date: the day it was first published, as YYYY-MM-DD.
// topics: the tags under the story.
// linkedin: the LinkedIn post, so readers can join the conversation there.
// body: one line for each paragraph. Write **bold** for bold words and
//   [words](https://...) for a link.
export const stories: Story[] = [
  {
    slug: "count-what-you-have",
    title: "Count what you have before you count what you lack",
    searchTitle: "Count what you have: a Christmas leadership story",
    description:
      "A plate of tilapia in Nairobi, five loaves and two fish, and a leader with 60% of the budget. A Christmas story about starting with what you have.",
    date: "2026-12-24",
    alt: "A whole fried tilapia with greens and tomato salad on a white plate, with ugali beside it, at Mama Oliech's in Nairobi",
    width: 1600,
    height: 756,
    topics: [
      "Leadership",
      "Christmas",
      "Faith",
      "Nairobi",
      "Becoming, Deliberately",
    ],
    linkedin:
      "https://www.linkedin.com/feed/update/urn:li:share:7541729646007091200",
    body: [
      "Every time I am in Nairobi, I make my way to Mama Oliech's in Hurlingham for one thing: the tilapia.",
      "I was there again recently, for the same plate that made this family restaurant famous.",
      "I am not the only one. Mark Zuckerberg sat down to it here on his 2016 visit to Kenya. When Barack Obama went home to Kogelo, the same family cooked his tilapia.",
      "A president, a tech founder and a Zimbabwean who keeps coming back, all drawn to the same fish.",
      "Sitting there, I thought of another meal of fish. It is one of the few miracles told in all four Gospels.",
      'Five thousand hungry people. A remote place. A late hour. The disciples did the sensible sums and said: send them away. Jesus asked one question. "How many loaves have ye? Go and see."',
      "Five loaves and two fish. One boy's lunch. Not enough by any measure, until it was counted, organised and given.",
      'I have watched leaders face the same sums. One came to me the night before a board meeting. "We need a hundred. We have sixty. The numbers do not work."',
      "I asked her what she actually had. Her team, by name. Her relationships. What she knew that nobody else in the room knew. She delivered that expansion on sixty percent of the budget.",
      "Most of us start by counting what is missing. The miracle started by counting what was there.",
      "As you sit down at your own table this Christmas, count what you have before you count what you lack.",
      "👇 What are you already holding that you have been treating as not enough?",
    ],
  },
  {
    slug: "the-call-about-cyclone-idai",
    title: "No briefing. No budget. No plan.",
    searchTitle: "The call that sent me to Cyclone Idai: a leadership story",
    description:
      "My phone rang as the plane taxied in Nairobi. Cyclone Idai had struck Zimbabwe, and I was asked to go. A story about the call, and what I did next.",
    date: "2026-12-18",
    alt: "Lovemore Nyatsine in a white hard hat and blue jacket, talking with two people in front of a military helicopter in a green valley",
    width: 1455,
    height: 1081,
    topics: [
      "Leadership",
      "Crisis leadership",
      "Resilience",
      "Cyclone Idai",
      "Zimbabwe",
    ],
    linkedin:
      "https://www.linkedin.com/feed/update/urn:li:share:7539596303777837056",
    body: [
      "I switched my phone on as the plane taxied in Nairobi. It rang almost immediately.",
      "March 2019. I was flying home from Burundi with four colleagues after a few days visiting our operations there.",
      "It was Dr Mboweni.",
      '"Lovemore, have you heard the news?"',
      "I hadn't. We had been in the air.",
      "Cyclone Idai had struck Zimbabwe's Eastern Highlands. Chimanimani and Chipinge were in terrible difficulty.",
      "Then he said what he had called to say:",
      '"I have been talking to the Chairman. We would like you to go and be on the ground."',
      "That was the whole call. No briefing. No budget. No plan.",
      'I was a Chief of Staff, not a crisis specialist. I have tried for years to remember whether I actually said the word "yes" on that tarmac. I know I went.',
      "When we reached the army camp in the mountains, I told the commander: we are not bringing a strategic plan. We are bringing ourselves. We will do whatever we can, and link our work to yours.",
      "The most important assignments of your life rarely come with a briefing. They come with a question, and a moment to decide.",
      "I tell the full story in my book [In the Eye of the Storm](https://www.amazon.com/Eye-Storm-Lovemore-Nyatsine-ebook/dp/B0H1W8THJ3).",
      "👇 When were you handed something you were never trained for? What did you do first?",
    ],
  },
  {
    slug: "honde-valley-footbridge",
    title: "From a photograph to a footbridge",
    searchTitle: "The story behind a footbridge in Honde Valley, Zimbabwe",
    description:
      "A photograph of a mother crossing a flooded river led to a 100-metre footbridge in Honde Valley. This is the part I saw, from Rwanda to Zimbabwe.",
    date: "2026-12-10",
    alt: "Two photos of Lovemore Nyatsine on footbridges: in Rwanda on 29 January 2025, and on San'anza Footbridge in Honde Valley, Zimbabwe, on 6 December 2026",
    width: 1600,
    height: 1111,
    topics: [
      "Community impact",
      "Footbridges",
      "Zimbabwe",
      "Econet",
      "Becoming, Deliberately",
    ],
    linkedin:
      "https://www.linkedin.com/feed/update/urn:li:share:7536718353579618305",
    body: [
      "It started with a photograph.",
      "A woman crossing a flooded river, a baby on her back.",
      "Mr Tommy Sithole sent it to our Founder and Chairman, Mr Strive Masiyiwa. It stayed with him. He asked Econet InfraCo to learn how to build footbridges ourselves.",
      "The full story is in [the article](https://www.heraldonline.co.zw/the-story-behind-econets-footbridge-programme/). I want to add the part I saw.",
      "**29 January 2025. Rwanda.**",
      "I was part of the team that went to study the Bridges to Prosperity model. That day was the Chairman's 64th birthday.",
      "So that morning I ran 6.4 km through the Rwandan hills.",
      "**One kilometre for every ten years.**",
      'Then I sent him a short message: "Chairman, I ran 6.4 km for you today. Happy birthday."',
      "He appreciated it. But a message is just a message.",
      "What matters is what came after.",
      "**6 December 2026. Honde Valley.**",
      "I walked across one of our own bridges. San'anza Footbridge. 100 metres of steel over a river that families used to cross on an old wooden bridge, risky every time the rains came.",
      "It now serves more than 300 households. The old crossing still stands beside it, a reminder of what came before.",
      "At Zindi, the next one is already rising.",
      "I saw the bridges in Rwanda. Now I have seen them at home in Zimbabwe, built by our own engineers, for our own communities.",
      "The picture that started it all was of a mother with no safe way across.",
      "**Today, in Honde Valley, there is one.**",
    ],
  },
  {
    slug: "framing-worlds",
    title: "Framing worlds",
    searchTitle: "Framing worlds: on faith and meeting Bishop T.D. Jakes",
    description:
      "For years I read and listened to Bishop T.D. Jakes and hoped to meet him. Then one day I did. A reflection on faith, desire and the words we speak.",
    date: "2026-11-29",
    alt: "Lovemore Nyatsine walking and talking with Bishop T.D. Jakes, with two men behind them",
    width: 1320,
    height: 980,
    topics: ["Faith", "Purpose", "Becoming, Deliberately"],
    linkedin:
      "https://www.linkedin.com/feed/update/urn:li:share:7532786127921967104",
    body: [
      "For years, I read Bishop T.D. Jakes' books, listened to his teachings and watched him on television. His words shaped parts of my thinking, my faith and how I understood purpose.",
      "I never quite knew how, or when, but I always hoped to meet him.",
      "**Then one day, I found myself standing beside him.**",
      "Hebrews 11:1 tells us that faith is the substance of things hoped for. Verse 3 says that through faith we understand that the worlds were framed by the word of God.",
      "I have always been fascinated by that idea: framing worlds. The power of what we believe, what we desire and what we keep speaking.",
      "**Desire is more than wanting.** Sometimes it is the seed of a future we cannot yet see. Words give that desire a voice. They shape our expectations, our courage, our choices and the way we walk towards what we believe is possible.",
      "I don't believe every spoken word magically makes things happen. But I do believe that what we carry in our hearts, nurture through faith and give voice to has a way of shaping the direction of our lives.",
      "Sometimes you spend years listening to someone from a distance, never knowing that one day life will bring you into the same room.",
      "**That, to me, is one of the beautiful mysteries of faith.**",
    ],
  },
];

export function storyDate(story: Story) {
  return new Date(story.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
