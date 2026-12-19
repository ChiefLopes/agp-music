# AGP Music — Assemblage of Gospel Propellers

A multi-page marketing site for the gospel group **Assemblage of Gospel Propellers (AGP Music)**, built to feel "like an encounter before a note is even played." Debut album: _Sounds of Heaven Vol. 1_.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a custom cathedral/concert-hall palette
- **Framer Motion** for entrance, scroll-reveal, and hover animations (all respect `prefers-reduced-motion`)
- **next/font** — Playfair Display (display) + Inter (body)
- **next/image** for all imagery
- **react-icons** for streaming + social brand icons
- No backend — all content lives in [`lib/data.ts`](lib/data.ts)

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Project structure

```
app/            # routes: / (home), /about, /music, /gallery, /contact
components/ui/      # Navbar, Footer, Button, SectionLabel, StreamingButton, Reveal, Section, icons
components/sections # HeroSection, LightRays, AlbumCard, SongCard, TrackList,
                    # GalleryGrid, MembersGrid, ContactForm, ContactInfo, PageHero, QuoteStrip, SpotifyEmbed
lib/            # data.ts (single source of truth), motion variants, hooks, utils
public/images/  # SVG placeholder art (album cover, members, gallery)
```

## Before launch — replace the placeholders

All placeholder values are marked in [`lib/data.ts`](lib/data.ts). Search for:

- `REPLACE` / `REPLACE_WITH_REAL_ID` — Spotify / Apple Music / YouTube Music URLs (album + each track) and the Spotify **embed** URL (`album.spotifyEmbedUrl`).
- `socialLinks` — Instagram / YouTube / Facebook URLs.
- `group.email` — the real booking email.
- `public/images/*.svg` — swap the generated placeholder art for real photography (update the paths in `data.ts` if you change extensions; `next.config.mjs` currently allows SVG via `dangerouslyAllowSVG` for the placeholders).

The contact form has no backend yet — submissions are validated client-side and `console.log`-ged. Wire `ContactForm`'s `onSubmit` to a real endpoint when ready.
