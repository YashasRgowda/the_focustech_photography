# The FocusTech Photography — website

Single-page site built with **Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + TypeScript**.

## Run it

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
npm run build    # production build (fully static: the page is prerendered)
npm start        # serve the production build
npm run lint
```

## Where things are

| Path | What |
| --- | --- |
| `src/app/layout.tsx` | `<head>`: SEO / Open Graph metadata, fonts (self-hosted via `next/font`), the pre-paint boot script |
| `src/app/page.tsx` | The page: sections in order, JSON-LD |
| `src/app/globals.css` | Tailwind theme (colours, breakpoints, easing, fonts) + the few global systems: scroll reveals, film grain, the India map |
| `src/components/sections/` | One file per section (Hero, About, Collections, Portfolio, Films, Destinations, Enquire, Footer) |
| `src/components/site/` | Page-wide behaviour: `SiteProvider` (smooth scroll, anchor links, filter / film / menu state), header, loader, film player, scroll effects |
| `src/components/ui/` | Building blocks: `Photo`, buttons, headings, icons |
| `src/data/` | Content: categories, collections, portfolio order, contact details, map data, photo manifest |
| `public/img`, `public/video` | Media (pre-sized WebP photos, films, hero loop) |
| `tools/` | Python/ffmpeg scripts that build the media and map data from the client's originals |
| `legacy-static/` | The previous plain HTML/CSS/JS version, kept for reference (`python3 legacy-static/dev_server.py`) |

## Common edits

- **Phone numbers / WhatsApp:** `src/data/site.ts`
- **Portfolio frames and their order:** `src/data/portfolio.ts` (`allOrder` puts a frame in the “All” mosaic)
- **Collection cards:** `src/data/collections.ts`
- **Map destinations:** edit `DESTINATIONS` in `tools/build_map.py` and re-run it (needs the Natural Earth GeoJSON; see the script)
- **New photos:** add them to `PHOTOS` in `tools/build_images.py` and run it. It writes `public/img/<slug>-<width>.webp` and updates `src/data/photo-manifest.json`, then use `<Photo slug="…" />`.

## Styling conventions

- Breakpoints are desktop-first, matching the design: `max-xl:` ≤1200px, `max-lg:` ≤1023px, `max-md:` ≤760px, `max-sm:` ≤480px.
- Theme colours: `paper`, `paper-2`, `ink`, `muted`, `line`, `night`, `gold`, `gold-deep`, `gold-2`, `gold-3` (e.g. `bg-paper`, `text-gold-3`).
- Layout rhythm lives in CSS variables: `px-(--gutter)`, `py-(--section)`, `gap-(--grid-gap)`.
- Scroll reveal: add `data-reveal` (and optionally `data-delay="1|2|3"`) to any element.
- `intro:` variant = hidden until the opening loader finishes (used by the hero and header).

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` to the final domain (adds the canonical URL and absolute Open Graph image URLs).
- Hosting: Vercel works with no configuration. For plain static hosting (any shared host / S3 / Netlify drop), in `next.config.ts` add `output: "export"` and set `cacheComponents` and `partialPrefetching` to `false` (Next.js doesn't support them with static export yet), then upload the `out/` folder. This was tested: it produces a complete `out/index.html`.
