# BeWanted || Interactive One Piece Inspired Manga & Wanted Poster Maker

**BeWanted** is a 100% client-side **One Piece** fan project where you enter your pirate name and portrait, play through a 4-chapter black-and-white Shonen manga adventure with voice narration, and earn a custom high-resolution Marine Wanted Poster shaped by your choices.

> **Privacy First. Nothing Is Saved:** There is no backend, database, or cloud storage. Your name and photo stay strictly in browser memory for your current session and disappear as soon as you refresh or close the tab.

## Features

- **Pirate Identity & Framing (iPhone HEIC Supported):** Upload JPG, PNG, WebP, or iPhone `.heic` / `.heif` photos (converted client-side via `heic2any`), then zoom and pan to frame your portrait in a live 4:3 poster preview.
- **4 Playable Grand Line Volumes:**
  1. *The Dawn Port Raid* (East Blue: Classic Swashbuckler)
  2. *Vault of the Golden Bell* (Sky Island: Treasure Hunt)
  3. *Breakout from Iron Reef* (Grand Line: Prison Break & Chaos)
  4. *The Forbidden Fruit Auction* (New World: High-Stakes Heist)
- **Black-and-White Shonen Manga Reader:** Multi-panel manga spreads with custom B&W illustrations, halftone screentones, speedlines, English + Japanese katakana SFX, witness reaction panels, and split hero speech bubbles featuring your name and manga-inked portrait.
- **Voice Narration:** Built-in browser speech narration (`window.speechSynthesis`) with Narrate / Stop and Mute controls.
- **Choice-Driven Marine Bounty System:** Every decision updates your live Berry (`฿`) bounty and tracks traits (`Chaos`, `Cunning`, `Honor`, `Infamy`) to calculate your final bounty, pirate epithet, threat rank, and status.
- **Realistic Wanted Poster Studio & PNG Export:** High-resolution (`900 × 1320`) HTML5 Canvas poster renderer featuring an aged antique parchment texture, `multiply` ink blending, custom vector Berry symbol, ornate side scroll flourishes, **Aged Parchment / Clean Print** paper styles, **DEAD OR ALIVE / ONLY ALIVE** mentions, portrait filters (**Full Color**, **Classic Sepia**, **Manga Ink**), optional **`???`** hidden bounty, and one-click PNG download.

## Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack) & React 19
- **Poster Rendering:** HTML5 Canvas API + Google Fonts (`Playfair Display`, `Scheherazade New`, `Oswald`, `Bangers`, `Space Grotesk`, `JetBrains Mono`)
- **Voice Narration:** Web Speech API (`speechSynthesis`)
- **HEIC Conversion:** `heic2any` (dynamically imported client-side on demand)

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev`: Start local development server
- `npm run lint`: Run ESLint
- `npm run build`: Create production build
- `npm run start`: Start production server

## Project Structure

```text
app/
├── components/
│   ├── BeWantedApp.jsx          # Main 4-step client flow & manga magazine shell
│   ├── IdentityStep.jsx         # Name input, HEIC/image upload & framing crop
│   ├── StorySelectStep.jsx      # 4 Manga Volume cover cards
│   ├── MangaStoryStep.jsx       # Pure B&W manga reader, choices & voice controls
│   ├── PosterStep.jsx           # Wanted Poster studio & PNG download
│   └── BeWantedApp.module.css   # Full Shonen manga UI styles
├── data/
│   └── stories.js               # 4 interactive stories & bounty scoring engine
├── hooks/
│   └── useNarrator.js           # Client-side Web Speech API narration hook
├── lib/
│   └── posterCanvas.js          # 900x1320 HTML5 Canvas Wanted Poster renderer
├── globals.css
├── layout.js
└── page.js
public/
├── manga/                       # B&W Shonen manga volume illustrations
└── poster/                      # Antique aged parchment texture
```

## Built By

**Olayinka Ismail Alausa** is a full-stack developer based in Lagos, Nigeria, building modern web products with Next.js, TypeScript, Node.js, and PostgreSQL.

- **Live App:** [bewanted-phi.vercel.app](https://bewanted-phi.vercel.app/)
- **Other Project:** [Make-A-Site](https://make-a-site.alausayinka.workers.dev)
- **GitHub:** [@AKOI2000](https://github.com/AKOI2000)
- **X (Twitter):** [@codeAlausa](https://x.com/codeAlausa)
- **LinkedIn:** [codeAlausa](https://www.linkedin.com/in/codeAlausa)
- **Instagram:** [@olayinkaalausa](https://www.instagram.com/olayinkaalausa)

## Disclaimer

I am just a fan of **One Piece** who built this for fun! **BeWanted** is an independent, non-commercial fan project inspired by Eiichiro Oda's *One Piece* and is not affiliated with, sponsored by, or endorsed by Eiichiro Oda, Shueisha, or Toei Animation. All rights to *One Piece* belong to their respective owners.
