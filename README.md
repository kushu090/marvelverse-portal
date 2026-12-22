# Marvelverse Angular Portal

A frontend-only MCU film explorer with 10 screens: demo login, shared layout, dashboard, phase explorer, movie details, character explorer, timeline, favorites, watched list, and trivia. Reusable movie cards included.

## Run

Requires Node.js compatible with Angular 19 (Node 20.11+ or 22.x recommended).

```bash
npm install
npm start
```

Open http://localhost:4200. No backend, API key or database required.

## Notes

- Seed data: `src/app/data/marvel-movies.data.ts`. Film-only catalog (no Disney+ shows). Year fields are approximate release-year metadata, **not exact dates**. The synopsis strings are generic starter descriptions, not verified plot summaries. Phase 6 and future projects may change.
- The timeline's catalog sequence is NOT canonical in-universe chronological order. Replace `storyOrder` with researched chronology before presenting it as such.
- No copyrighted movie posters are bundled. Movie cards use original CSS gradients and text instead.
- Demo login accepts any nonempty display name and is not a security boundary. Data is stored in browser localStorage; session login uses sessionStorage.
- Phase selection from dashboard uses URL query parameters.
- Source references for phase catalog: https://www.disneyplus.com/explore/articles/marvel-movies-in-order and https://editorial.rottentomatoes.com/guide/every-marvel-movie-by-release-date-in-order/ .
