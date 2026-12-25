# Voxa

![Voxa banner](docs/banner.png)

Voxa is an AI comic finder. Describe a scene or a line of dialogue and Voxa finds the panel it comes from. Comic pages are read with Google Cloud Vision OCR, chapters are indexed in Elasticsearch, and a semantic search endpoint matches plain-language queries to panels.

Built at a hackathon with Next.js (App Router).

## Status

The Vercel deployment is still online, but its backends (Google Cloud Vision and Elasticsearch) are not connected. The home page stays on "Loading books". Run the app locally with your own credentials to use it.

## Run locally

```bash
npm install
npm run dev
```

Add your credentials for Google Cloud Vision and Elasticsearch to `.env.local`. See `app/services/google.js`, `app/services/elastic.js` and `lib/elastic.js`.

## Routes

- `/` search for a panel
- `/reader/book` and `/reader/chapter` comic reader
- `/admin/books` and `/admin/panels` upload and review pages
- `/api/*` OCR, books, chapters, panels and semantic search endpoints

## Stack

Next.js App Router, React, Tailwind CSS, Google Cloud Vision (OCR), Elasticsearch (search).

## License

MIT
