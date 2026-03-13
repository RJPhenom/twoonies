export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  body?: string;
  date: string;
  readTime: string;
  tags: string[];
}

export const articles: Article[] = [
  {
    slug: 'canada-sovereignty-moment',
    title: "Canada's Sovereignty Moment",
    excerpt:
      "Trump's annexation rhetoric has done something no domestic politician could: made Canadians think seriously about what this country actually is and what it's willing to defend.",
    date: '2026-03-10',
    readTime: '6 min read',
    tags: ['sovereignty', 'United States', 'identity'],
  },
  {
    slug: 'why-the-ndp-is-irrelevant',
    title: 'Why the NDP Is Irrelevant (And How It Could Stop Being)',
    excerpt:
      "The party of working people can't figure out who working people are anymore. A frank assessment of the NDP's identity crisis heading into an election year.",
    date: '2026-03-03',
    readTime: '8 min read',
    tags: ['NDP', 'politics', 'left'],
  },
  {
    slug: 'alberta-secession-fantasy',
    title: "Alberta's Secession Fantasy Meets Reality",
    excerpt:
      "Wexit was always more therapy than strategy. But with Ottawa finally listening, does the grievance industry still have a market?",
    date: '2026-02-24',
    readTime: '5 min read',
    tags: ['alberta', 'politics', 'federalism'],
  },
  {
    slug: 'healthcare-wait-times-scandal',
    title: 'The Wait Time Scandal Nobody Wants to Fix',
    excerpt:
      "Canada's healthcare wait times are the worst in the developed world. We know why. We know how to fix it. We just won't.",
    date: '2026-02-17',
    readTime: '7 min read',
    tags: ['healthcare', 'policy'],
  },
  {
    slug: 'toronto-world-city-stalled',
    title: 'Toronto Wants to Be a World City. It Keeps Getting in Its Own Way.',
    excerpt:
      "The infrastructure, the talent, the culture — it's all there. So why does Toronto feel like it's stuck in permanent beta?",
    date: '2026-02-10',
    readTime: '9 min read',
    tags: ['toronto', 'cities', 'infrastructure'],
  },
  {
    slug: 'poilievre-populism-ceiling',
    title: "Poilievre's Populism Has a Ceiling",
    excerpt:
      "The anger plays well in the primaries. Whether it plays well enough in a general election is a different question entirely.",
    date: '2026-02-03',
    readTime: '6 min read',
    tags: ['conservatives', 'politics', 'election'],
  },
  {
    slug: 'immigration-backlash-numbers',
    title: "The Immigration Backlash Is About Numbers. And It Isn't.",
    excerpt:
      "Polling shows Canadians want lower immigration targets. But dig into the data and the picture is more complicated than the headlines suggest.",
    date: '2026-01-27',
    readTime: '7 min read',
    tags: ['immigration', 'policy', 'society'],
  },
  {
    slug: 'canadas-military-moment',
    title: "Canada's Military Moment",
    excerpt:
      "For decades, defence spending was an afterthought. Now NATO allies are losing patience and voters are starting to notice.",
    date: '2026-01-20',
    readTime: '5 min read',
    tags: ['military', 'NATO', 'foreign policy'],
  },
  {
    slug: 'pharmacare-fight',
    title: 'The Pharmacare Fight Is Just Getting Started',
    excerpt:
      "Canada finally has a national pharmacare framework. Whether it survives contact with provincial governments is another matter entirely.",
    date: '2026-01-13',
    readTime: '6 min read',
    tags: ['healthcare', 'policy', 'pharmacare'],
  },
  {
    slug: 'supply-management-sacred-cow',
    title: "Supply Management: Canada's Most Untouchable Policy",
    excerpt:
      "Every trade negotiator hates it. Every rural MP defends it. Supply management has survived decades of pressure — but can it survive this trade war?",
    date: '2026-01-06',
    readTime: '8 min read',
    tags: ['trade', 'agriculture', 'policy'],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
