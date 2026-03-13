# Twoonies — Launch Plan

## 1. Podcast Hosting — Captivate FM
- [ ] Create account at captivate.fm
- [ ] Upload episodes and artwork
- [ ] Copy the **RSS feed URL** from Captivate (you'll need it for step 3)
- [ ] Copy the **Captivate embed code** per episode (each episode gets a unique iframe src URL)
  - Replace `spotifyEpisodeId` in `src/data/episodes.ts` with a `captivateEpisodeId` field
  - Update the iframe src in `src/pages/index.astro` and `src/pages/episodes/[slug].astro`
- [ ] Captivate will automatically distribute your podcast to Spotify, Apple Podcasts, etc.

## 2. GitHub Pages — Hosting
- [ ] Create a GitHub repo (e.g. `github.com/yourname/twoonies`)
- [ ] Push this codebase to it
- [ ] Update `astro.config.mjs`:
  ```js
  export default defineConfig({
    site: 'https://yourname.github.io',
    base: '/twoonies', // omit if using a custom domain
  });
  ```
- [ ] If using a custom domain (e.g. twoonies.ca):
  - Add a `CNAME` file to `public/` containing your domain
  - Set the custom domain in GitHub repo Settings → Pages
  - No `base` needed in astro.config

## 3. GitHub Actions — Auto Deploy
- [ ] Create `.github/workflows/deploy.yml` (see below)
- [ ] In GitHub repo Settings → Pages → Source: set to **GitHub Actions**

### deploy.yml
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  schedule:
    - cron: '0 */2 * * *'  # rebuilds every 2 hours to pick up new episodes
  workflow_dispatch:         # allows manual trigger

jobs:
  build-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/deploy-pages@v4
        with:
          artifact_name: github-pages
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
```

## 4. RSS Feed Integration (optional upgrade)
Instead of manually updating `src/data/episodes.ts` for each episode,
refactor the site to fetch episodes from your Captivate RSS feed at build time.
Astro will parse the RSS XML, generate all pages automatically.
When the cron rebuild runs, new episodes appear on the site with no code changes needed.

## 5. Captivate Webhook (optional, for instant deploys)
- In Captivate settings, find the webhook/integration URL field
- Generate a `workflow_dispatch` trigger URL from GitHub Actions
- Paste it into Captivate — when you publish an episode, it hits the URL and triggers an immediate rebuild instead of waiting for the cron
