export interface Video {
  slug: string;
  youtubeId: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  tags: string[];
}

export const videos: Video[] = [
  {
    slug: 'mark-carney-explained',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Mark Carney, Explained',
    description:
      "Canada's new PM has a banker's resume and a politician's ambition. Here's what you actually need to know before the election.",
    date: '2026-03-08',
    duration: '12:44',
    tags: ['politics', 'election', 'liberals'],
  },
  {
    slug: 'tariff-war-what-happens-now',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'The Tariff War: What Happens Now?',
    description:
      "We mapped out four scenarios for where Canada-U.S. trade relations go from here. None of them are great.",
    date: '2026-03-01',
    duration: '9:18',
    tags: ['economy', 'trade', 'United States'],
  },
  {
    slug: 'housing-crisis-visualized',
    youtubeId: 'dQw4w9WgXcQ',
    title: "Canada's Housing Crisis, Visualized",
    description:
      "Charts, maps, and hard numbers showing why Canadian housing is broken — and who benefits from keeping it that way.",
    date: '2026-02-20',
    duration: '15:02',
    tags: ['housing', 'policy', 'data'],
  },
  {
    slug: 'constitution-actually-explained',
    youtubeId: 'dQw4w9WgXcQ',
    title: "Canada's Constitution, Actually Explained",
    description:
      "The document governing 40 million people is surprisingly short and surprisingly weird. Let's go through it.",
    date: '2026-02-13',
    duration: '18:30',
    tags: ['constitution', 'law', 'explainer'],
  },
  {
    slug: 'cbc-debate-should-it-exist',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Should the CBC Exist?',
    description:
      "It's Canada's most controversial public institution. We steelman both sides of the debate as honestly as we can.",
    date: '2026-02-06',
    duration: '11:55',
    tags: ['media', 'CBC', 'culture'],
  },
  {
    slug: 'senate-actually-does',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'What the Senate Actually Does (And Why It Matters)',
    description:
      "Canadians have a vague awareness that the Senate exists. Here's why you should know more than that.",
    date: '2026-01-30',
    duration: '14:08',
    tags: ['senate', 'politics', 'explainer'],
  },
];

export function getVideo(slug: string): Video | undefined {
  return videos.find((v) => v.slug === slug);
}
