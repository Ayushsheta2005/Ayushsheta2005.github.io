# CLAUDE.md

Single-page portfolio: Astro, plain CSS, no client-side libraries. See `README.md` for how to run and publish it.

- Content belongs in `src/config.ts`, never in the components. Every number there must be backed by the project's repository or résumé.
- Styles are in `src/styles/global.css`, written with semantic class names. Use the colour variables at the top; each has a light and a dark value.
- Headings are IBM Plex Mono, text is IBM Plex Sans.
- Motion is decoration only: nothing may wait for a scroll to become readable, and all of it is off under `prefers-reduced-motion`.
- The hero is `position: sticky`, so don't give it an `id` to link to: browsers would not scroll back to it.
- There is no test suite. After a change, run `npm run build` and look at the page at 360, 768 and 1440 px, in light and dark.
