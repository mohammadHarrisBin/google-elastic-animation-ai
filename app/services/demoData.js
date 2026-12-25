// Demo data for Voxa.
// When Elasticsearch and Google Cloud are not configured, the API routes serve
// this small built-in comic library so the whole app works: library, reader,
// panel view and AI-style search. Panel art is drawn as inline SVG.

export const isDemoMode = () =>
  !process.env.ELASTIC_URL || !process.env.ELASTIC_API_KEY;

const PALETTES = {
  lantern: { sky1: "#0f172a", sky2: "#1e293b", ink: "#f8fafc", accent: "#fbbf24", paper: "#0b1220" },
  harbor: { sky1: "#111827", sky2: "#312e81", ink: "#f8fafc", accent: "#22d3ee", paper: "#0b1220" },
  comet: { sky1: "#1c1917", sky2: "#7c2d12", ink: "#fff7ed", accent: "#fb923c", paper: "#140f0c" },
};

const wrap = (text, max = 28) => {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max) {
      lines.push(line.trim());
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
};

// One comic panel as an SVG data URI. 800 x 560.
const panelArt = (palette, chapter, panel, caption, bubble, seed) => {
  const P = PALETTES[palette];
  const rows = wrap(bubble, 30);
  const bubH = 34 + rows.length * 28;
  const bx = 60, by = 370, bw = 400;
  const ink = P.ink;
  const art = [
    // sky
    `<rect width="800" height="560" fill="url(#sky)"/>`,
    // moon / sun
    `<circle cx="${640 - seed * 37}" cy="${110 + seed * 11}" r="${46 + seed * 6}" fill="${P.accent}" opacity="0.9"/>`,
    // far hills / skyline
    `<path d="M0 360 L110 250 L210 330 L330 220 L450 340 L560 270 L680 350 L800 300 L800 560 L0 560 Z" fill="${P.sky2}" opacity="0.85"/>`,
    // near ground
    `<path d="M0 430 C200 390 520 460 800 410 L800 560 L0 560 Z" fill="${P.paper}"/>`,
    // a lantern / sign post
    `<rect x="${120 + seed * 24}" y="250" width="8" height="200" fill="${P.sky2}"/>`,
    `<circle cx="${124 + seed * 24}" cy="246" r="26" fill="${P.accent}" opacity="0.55"/>`,
    `<circle cx="${124 + seed * 24}" cy="246" r="13" fill="${P.accent}"/>`,
    // small figure
    `<circle cx="${560 + seed * 19}" cy="380" r="22" fill="${P.ink}" opacity="0.92"/>`,
    `<path d="M${530 + seed * 19} 520 C${535 + seed * 19} 440 ${585 + seed * 19} 440 ${590 + seed * 19} 520 Z" fill="${P.ink}" opacity="0.92"/>`,
    // panel frame
    `<rect x="12" y="12" width="776" height="536" fill="none" stroke="${ink}" stroke-width="5" opacity="0.9"/>`,
    // caption strip
    `<rect x="34" y="30" width="${caption.length * 8.6 + 34}" height="36" fill="${P.paper}" opacity="0.88" rx="4"/>`,
    `<text x="48" y="55" font-family="Georgia, serif" font-size="17" fill="${ink}">${caption}</text>`,
    // speech bubble
    `<path d="M${bx} ${by} h${bw} a18 18 0 0 1 18 18 v${bubH} a18 18 0 0 1 -18 18 h-${bw - 70} l-24 26 l4 -26 h-${50} a18 18 0 0 1 -18 -18 v-${bubH} a18 18 0 0 1 18 -18 z" fill="${ink}"/>`,
    ...rows.map(
      (r, i) =>
        `<text x="${bx + 24}" y="${by + 42 + i * 28}" font-family="Georgia, serif" font-size="21" fill="#0f172a">${r
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")}</text>`
    ),
  ].join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky1}"/><stop offset="1" stop-color="${P.sky2}"/></linearGradient></defs>${art}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};

const coverArt = (palette, title, author) => {
  const P = PALETTES[palette];
  const lines = wrap(title, 14);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="720" viewBox="0 0 480 720">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky1}"/><stop offset="1" stop-color="${P.sky2}"/></linearGradient></defs>
<rect width="480" height="720" fill="url(#g)"/>
<circle cx="350" cy="170" r="80" fill="${P.accent}" opacity="0.85"/>
<path d="M0 520 L120 380 L220 470 L320 350 L480 500 L480 720 L0 720 Z" fill="${P.paper}" opacity="0.9"/>
<rect x="16" y="16" width="448" height="688" fill="none" stroke="${P.ink}" stroke-width="4" opacity="0.5"/>
<text x="40" y="84" font-family="ui-monospace, Menlo, monospace" font-size="18" letter-spacing="4" fill="${P.accent}">VOXA COMICS</text>
${lines
  .map(
    (l, i) =>
      `<text x="40" y="${620 - (lines.length - 1 - i) * 52}" font-family="Georgia, serif" font-weight="700" font-size="46" fill="${P.ink}">${l}</text>`
  )
  .join("")}
<text x="42" y="${650}" font-family="Georgia, serif" font-size="20" fill="${P.ink}" opacity="0.8">${author}</text>
</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};

const SCRIPT = [
  {
    palette: "lantern",
    id: "book_lantern_keeper",
    title: "The Lantern Keeper",
    author: "Mira Tan",
    language: "English",
    created_at: "2026-01-12T08:00:00Z",
    chapters: [
      {
        number: 1,
        title: "The Last Light",
        panels: [
          { caption: "Chapter 1 · The Last Light", bubble: "Every night I climb the hill with one small flame." },
          { caption: "The hill path", bubble: "If the lantern goes dark, the ships lose their way home." },
          { caption: "A visitor", bubble: "You are late tonight, keeper. The wind is already rising." },
          { caption: "The storm", bubble: "Then we tie the lantern down and hold it together." },
        ],
      },
      {
        number: 2,
        title: "A Wider Flame",
        panels: [
          { caption: "Chapter 2 · A Wider Flame", bubble: "The old keeper left me a map of every lamp on the coast." },
          { caption: "The map", bubble: "Some of them have been dark for years. I will wake them one by one." },
          { caption: "First crossing", bubble: "One flame is enough to light the next." },
        ],
      },
    ],
  },
  {
    palette: "harbor",
    id: "book_neon_harbor",
    title: "Neon Harbor",
    author: "Devon Lim",
    language: "English",
    created_at: "2026-02-03T08:00:00Z",
    chapters: [
      {
        number: 1,
        title: "Night Ferry",
        panels: [
          { caption: "Chapter 1 · Night Ferry", bubble: "The last ferry leaves the harbor at midnight sharp." },
          { caption: "The docks", bubble: "The sign says closed, but the lights are still on inside." },
          { caption: "The rain", bubble: "Take the ticket, keep your hood up, and do not look back." },
          { caption: "Under the bridge", bubble: "The signal is weak here. Wait until we clear the bridge." },
        ],
      },
      {
        number: 2,
        title: "Signal Run",
        panels: [
          { caption: "Chapter 2 · Signal Run", bubble: "A message arrives from a ship that is not on any list." },
          { caption: "The antenna", bubble: "Turn the dial until the static turns into a voice." },
          { caption: "The reply", bubble: "Whatever you hear next, write it down before the signal fades." },
        ],
      },
    ],
  },
  {
    palette: "comet",
    id: "book_paper_comet",
    title: "Paper Comet",
    author: "Sofia Ng",
    language: "English",
    created_at: "2026-03-21T08:00:00Z",
    chapters: [
      {
        number: 1,
        title: "Launch Window",
        panels: [
          { caption: "Chapter 1 · Launch Window", bubble: "A paper comet only flies if you fold the wings just right." },
          { caption: "The workshop", bubble: "Blueprints first, then one test throw from the roof." },
          { caption: "Liftoff", bubble: "It clears the street lamps and keeps climbing." },
        ],
      },
    ],
  },
];

const bubbleBox = (bubble, index) => {
  const rows = wrap(bubble, 30);
  return { x: 60 / 800, y: 370 / 560, width: 400 / 800, height: (34 + rows.length * 28 + 30) / 560, index };
};

const BOOKS = SCRIPT.map((b) => ({
  _id: b.id,
  _source: {
    title: b.title,
    author: b.author,
    language: b.language,
    image_art_base_64: coverArt(b.palette, b.title, b.author),
    created_at: b.created_at,
    book_id: b.id,
  },
}));

const PANELS = [];
for (const b of SCRIPT) {
  for (const ch of b.chapters) {
    ch.panels.forEach((p, i) => {
      const bubble = p.bubble;
      const box = bubbleBox(bubble, i);
      PANELS.push({
        _id: `${b.id}_c${ch.number}_p${i + 1}`,
        _source: {
          book_id: b.id,
          chapter_number: ch.number,
          chapter_title: ch.title,
          panel_number: i + 1,
          ocr_text: `${p.caption}. ${bubble}`,
          image_url_base64: panelArt(b.palette, ch.number, i + 1, p.caption, bubble, i + ch.number),
          bubble_text_coordinates: [{ text: bubble, bbox: { x: box.x, y: box.y, width: box.width, height: box.height } }],
        },
      });
    });
  }
}

export const demoBooks = () => BOOKS;
export const demoBook = (bookId) => BOOKS.find((b) => b._id === bookId);
export const demoPanels = (bookId, chapterNumber) =>
  PANELS.filter(
    (p) =>
      p._source.book_id === bookId &&
      String(p._source.chapter_number) === String(chapterNumber)
  );

// Chapter buckets shaped like the Elasticsearch aggregation the reader expects.
export const demoChapters = (bookId) => {
  const panels = PANELS.filter((p) => p._source.book_id === bookId);
  const seen = new Map();
  for (const p of panels) {
    if (!seen.has(p._source.chapter_number)) {
      seen.set(p._source.chapter_number, p._source.chapter_title);
    }
  }
  const sorted = [...seen.entries()].sort((a, b) => a[0] - b[0]);
  return {
    titles: sorted.map(([, title]) => ({ key: title })),
    chapters: sorted.map(([num]) => ({ key: num })),
  };
};

// Plain keyword search over panel text and bubbles. Good enough to show how
// the search result cards and bubble highlights work without ELSER.
const STOP = new Set(["the", "a", "an", "and", "or", "of", "to", "in", "on", "is", "are", "for", "with", "what", "who", "where", "how", "does", "do"]);

export const demoSearch = (query, bookId) => {
  const terms = String(query || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
  if (!terms.length) return { results: [], total: 0 };

  const scored = PANELS.filter((p) => !bookId || p._source.book_id === bookId)
    .map((p) => {
      const text = p._source.ocr_text.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (text.includes(t)) score += 2;
        else if (text.includes(t.slice(0, 4))) score += 0.5;
      }
      const bubbles = p._source.bubble_text_coordinates
        .map((b) => {
          const bt = b.text.toLowerCase();
          let s = 0;
          for (const t of terms) if (bt.includes(t)) s += 3;
          return { text: b.text, bbox: b.bbox, score: s };
        })
        .filter((b) => b.score > 0)
        .sort((a, b) => b.score - a.score);
      return { panel: p, score, matched: bubbles };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);

  return {
    results: scored.map((r) => ({
      id: r.panel._id,
      score: r.score,
      book_id: r.panel._source.book_id,
      chapter_number: r.panel._source.chapter_number,
      panel_number: r.panel._source.panel_number,
      image_url_base64: r.panel._source.image_url_base64,
      bubble_text_coordinates: r.panel._source.bubble_text_coordinates,
      matched_bubbles: r.matched,
    })),
    total: scored.length,
  };
};
