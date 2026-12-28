# CLAUDE.md

Portfolio: Astro, plain CSS, no client-side libraries. A home page and one page per project. See `README.md` for how to run and publish it.

- Text and numbers belong in `src/content.ts`, never in the components. Every number must be backed by the project's repository or résumé. If they disagree, use the repository's latest measured value.
- A lens (`?for=swe|ml|quant`) picks the headline, the demo, the projects and the résumé. A new project must be in the `all` lens.
- Styles are in `src/styles/global.css`, written with semantic class names. Use the colour variables at the top; each has a light and a dark value.
- Headings are Sofia Sans Condensed, text is Instrument Sans, both served from `public/fonts`.
- In charts, vermilion marks the result and everything else is grey.
- Internal links are relative, through `root` ("" on the home page, "../../" on a project page).
- Motion is decoration only: nothing may wait for a scroll to become readable, and all of it is off under `prefers-reduced-motion`. The page must work without JavaScript.
- There is no test suite. After a change, run `npm run build` and look at the page at 360, 768 and 1440 px, in light and dark.
