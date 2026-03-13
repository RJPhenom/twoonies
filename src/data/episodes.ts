export interface Episode {
  slug: string;
  number: number;
  title: string;
  description: string;
  longDescription: string;
  duration: string;
  date: string;
  tags: string[];
  guests?: string[];
  spotifyEpisodeId: string;
}

export const episodes: Episode[] = [
  {
    slug: 'tariffs-trade-war-canadas-move',
    number: 42,
    title: "Tariffs & the Trade War: Canada's Move",
    description:
      "The U.S. just slapped a 25% tariff on Canadian goods. We break down what it means for your grocery bill, the auto sector, and whether the toonies in your pocket are worth less today than yesterday.",
    longDescription:
      "The U.S. just slapped a 25% tariff on Canadian goods. We break down what it means for your grocery bill, the auto sector, and whether the toonies in your pocket are worth less today than yesterday. Plus: Ottawa's retaliatory options and why Alberta's reaction is complicated.",
    duration: '58:12',
    date: '2026-03-01',
    // Test ID — Canadaland "COMMONS: The Tariff War" (replace with your real episode ID)
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['economy', 'trade', 'United States', 'US Politics'],
    guests: ['Dr. Priya Anand — Trade Economist, UofT'],
  },
  {
    slug: 'carney-vs-poilievre-who-wins-the-west',
    number: 41,
    title: 'Carney vs. Poilievre: Who Wins the West?',
    description:
      "With an election looming, both leaders are pitching hard to western Canada. We dig into the policy gaps, the rhetoric, and what voters in Calgary actually care about.",
    longDescription:
      "With an election looming, both leaders are pitching hard to western Canada. We dig into the policy gaps, the rhetoric, and what voters in Calgary actually care about. Our guest just returned from a two-week road trip through the Prairies.",
    duration: '1:04:38',
    date: '2026-02-22',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['politics', 'election', 'liberals', 'conservatives'],
    guests: ['Marcus Webb — Political Correspondent'],
  },
  {
    slug: 'the-housing-crisis-is-a-policy-crisis',
    number: 40,
    title: 'The Housing Crisis Is a Policy Crisis',
    description:
      "We stop blaming immigrants and start blaming zoning laws. A deep dive into why Canadian cities are so expensive and who actually has the power to fix it.",
    longDescription:
      "We stop blaming immigrants and start blaming zoning laws. A deep dive into why Canadian cities are so expensive and who actually has the power to fix it. Hint: it's not Ottawa.",
    duration: '52:44',
    date: '2026-02-15',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['housing', 'cities', 'policy'],
  },
  {
    slug: 'quebec-distinct-society-2026',
    number: 39,
    title: "Quebec's Distinct Society — Still Distinct?",
    description:
      "Bill 96, language politics, and the CAQ's grip on power. What does Quebec nationalism look like in 2026 and is the rest of Canada paying attention?",
    longDescription:
      "Bill 96, language politics, and the CAQ's grip on power. What does Quebec nationalism look like in 2026 and is the rest of Canada paying attention? Guest Isabelle Tremblay joins us from Montreal.",
    duration: '49:55',
    date: '2026-02-08',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['quebec', 'language', 'culture'],
    guests: ['Isabelle Tremblay — Journalist, Le Devoir'],
  },
  {
    slug: 'first-nations-resource-rights',
    number: 38,
    title: 'Whose Land, Whose Resources?',
    description:
      "A frank conversation about First Nations resource rights, the pipeline debate, and how consultation has evolved over the past decade.",
    longDescription:
      "A frank conversation about First Nations resource rights, the pipeline debate, and how consultation has (and hasn't) evolved over the past decade. We're joined by a former treaty negotiator who pulls no punches.",
    duration: '1:01:20',
    date: '2026-02-01',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['indigenous', 'resources', 'environment'],
    guests: ['Thomas Redcloud — Former Treaty Negotiator'],
  },
  {
    slug: 'canadian-identity-what-even-is-it',
    number: 37,
    title: 'Canadian Identity: What Even Is It?',
    description:
      "Hockey, poutine, and apologizing too much — we go beyond the clichés to ask what actually binds Canadians together in 2026.",
    longDescription:
      "Hockey, poutine, and apologizing too much — we go beyond the clichés to ask what actually binds Canadians together in 2026. Spoiler: it's complicated. We survey listeners coast to coast.",
    duration: '44:30',
    date: '2026-01-25',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['culture', 'identity', 'society'],
  },
  {
    slug: 'carbon-tax-is-dead-now-what',
    number: 36,
    title: 'Carbon Tax Is Dead. Now What?',
    description:
      "The federal carbon price has been scrapped. We ask climate experts what Canada's emissions future looks like without it.",
    longDescription:
      "The federal carbon price has been scrapped. We ask climate experts and economists what Canada's emissions future looks like without it — and what comes next. Is there a Plan B, or are we flying blind?",
    duration: '55:08',
    date: '2026-01-18',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['climate', 'environment', 'policy'],
    guests: ['Dr. Sandra Osei — Climate Policy, McGill'],
  },
  {
    slug: 'canada-media-crisis',
    number: 35,
    title: "Canada's Media Crisis",
    description:
      "Local newspapers are dying. The CBC is under threat. Who tells Canada's stories when no one's left to pay for journalism?",
    longDescription:
      "Local newspapers are dying. The CBC is under threat. Online giants pay nothing. We ask: who tells Canada's stories when no one's left to pay for journalism? A candid talk with two veteran journalists.",
    duration: '47:22',
    date: '2026-01-11',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['media', 'journalism', 'culture'],
    guests: ['Fatima Al-Hassan — Investigative Journalist', 'Roy Mackenzie — Former CBC Producer'],
  },
  {
    slug: 'military-spending-reckoning',
    number: 34,
    title: "2% GDP: Canada's Military Reckoning",
    description:
      "NATO wants 2% of GDP on defence. Canada spends roughly half that. We look at what it would actually take to close the gap — and whether Canadians are ready to pay for it.",
    longDescription:
      "NATO wants 2% of GDP on defence. Canada spends roughly half that. We look at what it would actually take to close the gap — and whether Canadians are ready to pay for it.",
    duration: '51:09',
    date: '2026-01-04',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['military', 'NATO', 'foreign policy'],
  },
  {
    slug: 'pharmacare-what-comes-next',
    number: 33,
    title: 'Pharmacare: What Comes Next',
    description:
      "The federal framework is passed. Now comes the hard part — getting provinces on board. We break down who wins, who stalls, and what patients can actually expect.",
    longDescription:
      "The federal framework is passed. Now comes the hard part — getting provinces on board. We break down who wins, who stalls, and what patients can actually expect.",
    duration: '53:44',
    date: '2025-12-28',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['healthcare', 'pharmacare', 'policy'],
    guests: ['Dr. Anya Mehta — Health Policy, UBC'],
  },
  {
    slug: 'immigration-numbers-debate',
    number: 32,
    title: 'The Immigration Numbers Debate',
    description:
      "Canada's immigration targets have exploded — and so has the backlash. We ask whether the political consensus that's held for 40 years is finally cracking.",
    longDescription:
      "Canada's immigration targets have exploded — and so has the backlash. We ask whether the political consensus that's held for 40 years is finally cracking.",
    duration: '1:02:15',
    date: '2025-12-21',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['immigration', 'policy', 'society'],
    guests: ['Naomi Okafor — Demographer, Statistics Canada'],
  },
  {
    slug: 'ottawa-dysfunction-explained',
    number: 31,
    title: "Ottawa's Dysfunction, Explained",
    description:
      "Minority governments, procedural warfare, and a Senate that nobody understands. We map out exactly why Ottawa feels so broken right now.",
    longDescription:
      "Minority governments, procedural warfare, and a Senate that nobody understands. We map out exactly why Ottawa feels so broken right now — and what would actually fix it.",
    duration: '48:50',
    date: '2025-12-14',
    spotifyEpisodeId: '2YvBTv7CByY2tBv7VXSeR1',
    tags: ['parliament', 'politics', 'democracy'],
  },
];

export function getEpisode(slug: string): Episode | undefined {
  return episodes.find((e) => e.slug === slug);
}

export function getLatestEpisode(): Episode {
  return episodes[0];
}
