# Order in Insanity — Portfolio

> Personal portfolio — an interactive silicon brain as the centrepiece.

## Stack
- React 19 + Vite
- Tailwind CSS v3
- Anime.js v4 — SVG animations, node pulses, trace drawing
- GSAP — panel slide + stagger transitions

## Local dev

```bash
npm install
npm run dev
```

## Deploy to Netlify via GitHub

1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Select your repo
4. Build settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy** — you'll get a live URL in ~1 minute

## Customise

| What | Where |
|---|---|
| Your name | `src/App.jsx` — the `#oi-center-text` div |
| Contact links | `src/data/panelData.js` — `CONTACT_LINKS` |
| Panel content | `src/components/panels/*.jsx` |
| Brain layout | `src/data/brainData.js` |
| Colors | `tailwind.config.js` |
