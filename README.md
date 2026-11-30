# Hancok

A gaming community & eSports landing page built with **Next.js 16 (App Router)** and **Tailwind CSS v4**.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4** — design tokens defined in `src/app/globals.css`
- **next/font** — Oswald & Barlow Condensed
- **Font Awesome 6** (CDN)
- **next/image** for optimized images

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/               # Routes, layout, metadata, global styles
├── components/
│   ├── common/        # Header, Footer
│   ├── home/          # Home page sections (Banner, About, Live, Sale, ...)
│   └── ui/            # Shared primitives (Button, Container)
├── constants/site.js  # Site config: name, description, url, nav links
└── lib/utils.js       # cn() class-name helper
public/images/         # Page images
```

## Notes

- This is a **frontend-only** project (no backend).
- Navigation uses in-page anchors (`#about`, `#live`, `#sale`, `#team`, `#qna`).
- Update the site name / description / URL in `src/constants/site.js` before deploying.
