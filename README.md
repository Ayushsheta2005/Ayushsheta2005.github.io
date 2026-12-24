# ayushsheta2005.github.io

Source of my portfolio, https://ayushsheta2005.github.io. It is one static page built with [Astro](https://astro.build/), with plain CSS and no client-side libraries.

## Change the content

All text lives in `src/config.ts`. For a project, `figure` is the large number on its card, `figureNote` says what the number means, and `short` is its name in the side index.

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # writes dist/
```

## Publish

GitHub Pages serves the `main` branch, which holds only built files. Build here, then copy the contents of `dist/` onto `main`.

`public/og.png` is the picture shown when the link is shared. It is a screenshot of the hero at 1200 × 630, so retake it if the hero changes.

## How it works

- `src/components/Cluster.astro` is the toy Raft cluster in the hero: elections, heartbeats and log replication in one script. It simplifies the protocol (each heartbeat carries the whole log). Under reduced motion it skips the animation and jumps to the settled state.
- The scroll effects are CSS: `position: sticky` for the stacked cards and the headings, and scroll-driven animations for the progress bar and the timeline. Browsers without them show the same page, still.
- Colours follow the system's light or dark setting. The palette is at the top of `src/styles/global.css`.

Started from [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) by Ryan Fitzgerald (MIT, see `LICENSE.md`).
