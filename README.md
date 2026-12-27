# Voxa

![Voxa banner](docs/banner.png)

Voxa is an AI comic reader: upload comic pages, OCR the speech bubbles, and search panels in natural language. This Next.js app has a library, a reader with panel-by-panel view, text search that highlights the matching bubble, and an admin panel for uploads.

The original build needed Elasticsearch Serverless (with ELSER) and Google Cloud Vision, so it stayed on "Loading books" for anyone without those accounts. It now ships with a built-in demo library, so every screen works out of the box.

## Screenshots

![Library](docs/screenshots/01-library.jpg)

![Book page with search results](docs/screenshots/02-search.jpg)

![Chapter reader](docs/screenshots/03-reader.jpg)

## Demo mode

When `ELASTIC_URL` / `ELASTIC_API_KEY` are not set, the API routes serve demo data from `app/services/demoData.js`:

- Three demo comics (The Lantern Keeper, Neon Harbor, Paper Comet) with chapters and panels.
- Panel art and book covers are drawn as inline SVG, so no image hosting is needed.
- Each panel has OCR text and bubble boxes, so the reader, the bubble highlight on search jump, and the matched-text cards all work.
- Search is a plain keyword match over panels and bubbles (`/api/search/semantic` returns the same shape as the Elasticsearch version).
- Write routes (`POST /api/books`, `POST /api/panels`) answer with a demo notice instead of failing.

Set both `ELASTIC_URL` and `ELASTIC_API_KEY` to switch back to the real Elasticsearch path. The admin upload flow still needs Google Cloud Vision credentials for OCR.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Then try `/reader/book?book_id=book_lantern_keeper` and search for "lantern flame ships".

Production build: `npm run build && npm start`.

## Environment (optional, full mode)

| Variable | Used for |
| --- | --- |
| `ELASTIC_URL` | Elasticsearch Serverless endpoint |
| `ELASTIC_API_KEY` | Elasticsearch API key |
| `GOOGLE_APPLICATION_CREDENTIALS` (or Vision key) | OCR of uploaded pages |
| Google Cloud Storage settings | Panel image upload |

## Hosting

Voxa is a Next.js server app (API routes), so it needs a Node host. The repo has a one-click Render blueprint (`render.yaml`): a free Node web service in Singapore. No env vars are needed for demo mode.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/mohammadHarrisBin/google-elastic-animation-ai)

Render asks you to sign in with GitHub, then builds and starts the app for you. The free plan sleeps after 15 minutes idle, so the first load can take about a minute.

Vercel works too if you prefer it: import the repo, no env vars needed for demo mode.

## Stack

Next.js App Router, React, Tailwind CSS, Elasticsearch Node client, Google Cloud Vision and Storage, Anthropic/Google AI for chat search, Lucide icons.

## License

MIT
