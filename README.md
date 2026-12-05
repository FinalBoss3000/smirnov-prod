# deymzzz prod. — website

Hebrew (RTL) site for deymzzz prod., short-form video for business owners. React + Vite + Tailwind CSS.

## Setup
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
Netlify builds `main` automatically (`netlify.toml`: `npm run build`, publishes `dist`).

## Editing content
- `src/content/site.js` — WhatsApp number, email, legal details, hero questions, services, FAQ
- `src/content/works.js` — videos in the works carousel (Instagram, TikTok, YouTube, Wistia, Vimeo, Drive or `/videos/*.mp4`)
- `src/content/testimonials.js` — video testimonials (section hidden while empty)
