# Abdulrahman Ramadan — Premium Portfolio

A production-ready Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion
personal portfolio site for **Abdulrahman Ramadan** — creative designer, video editor,
photographer, Arabic calligraphy artist, and civil engineering student.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — themed with the brand palette (Primary `#18264A`, Secondary `#A9BEEA`,
  Accent `#BDEFE6`, Background `#F8F8F8`, Text `#2E2E2E`)
- **Framer Motion** — page transitions, scroll reveals, hover/magnetic effects, counters
- **lucide-react** — icon set
- Full **Arabic (RTL) / English (LTR) / Turkish (LTR)** language switching, no page reload
- **Dark / light mode**, custom cursor, scroll progress bar, loading screen, back-to-top,
  floating WhatsApp button, basic PWA manifest + offline service worker

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site defaults to Arabic + RTL, matching the brief.

## Project structure

```
app/                 routes, layout, global styles, sitemap
components/          all UI sections & widgets (one component per section)
context/             LanguageContext (i18n) and ThemeContext (dark/light)
data/                ⭐ the CMS — edit these files to change site content
  translations.ts    every UI string in ar/en/tr
  projects.ts        portfolio items (categories, gallery, case study, etc.)
  services.ts        service cards
  testimonials.ts     client reviews
  blog.ts            blog posts (markdown body field ready for a renderer)
  skills.ts          skill cards + proficiency level
lib/                 small shared helpers
public/              images, patterns, manifest, robots.txt, service worker
```

## Editing content (no code changes needed)

Everything editorial lives in `/data`. Each item is a plain object with
`{ ar, en, tr }` fields so all three languages stay in sync. To add a new
portfolio project, duplicate an object in `data/projects.ts` and fill in your
own copy + image paths.

## Replacing placeholder assets

This build ships with placeholder blocks instead of real photography because
the linked Google Drive folder couldn't be read directly by this environment
(Drive folder listings require a signed-in session). To finish the visual
polish:

1. Download your files from the shared Drive folder.
2. Drop them into `/public/images` (portraits, project covers/galleries,
   client photos) and `/public/cv` (your CV PDF).
3. Update the corresponding paths in `data/projects.ts`, `data/testimonials.ts`,
   `components/Hero.tsx`, and `components/About.tsx`.
4. Replace `/public/icons/favicon.svg` and generate `icon-192.png` /
   `icon-512.png` for the PWA manifest from your real logo.

## Before launch checklist

- [ ] Swap placeholder images for real photography/designs
- [ ] Set the real WhatsApp number in `components/WhatsAppButton.tsx` and
      `components/Contact.tsx`
- [ ] Set the real contact email in `components/Contact.tsx`
- [ ] Add your CV PDF at `public/cv/abdulrahman-ramadan-cv.pdf`
- [ ] Wire the contact form to a real backend (Formspree, Resend, an API route, etc.)
- [ ] Add a real Google Maps embed URL in `components/Contact.tsx`
- [ ] Replace `metadataBase` domain in `app/layout.tsx` with your real domain
- [ ] Add Google Analytics (drop the snippet in `app/layout.tsx`)
- [ ] Generate real PNG app icons referenced in `public/manifest.json`

## Notes on performance & accessibility

- Images should be added via `next/image` once real assets are in place, for
  automatic optimization, lazy loading, and responsive sizing.
- Keyboard focus states, reduced-motion handling, and semantic landmarks are
  already included in `app/globals.css` and throughout the components.
- `app/sitemap.ts` and `public/robots.txt` are wired for SEO; update the
  domain once it's live.
