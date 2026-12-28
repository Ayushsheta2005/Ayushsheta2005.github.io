# ayushsheta2005.github.io

Source of my portfolio, https://ayushsheta2005.github.io. It is a static site built with [Astro](https://astro.build/), with plain CSS and no client-side libraries: a home page and one page per project.

## Change the content

All text and every number live in `src/content.ts`.

- **Add a project:** add an entry to `projects`, then put its `slug` in the lenses that should show it. The card, the chart, the project's page and the sitemap follow from that.
- **Charts:** `chart` is drawn from its numbers when the site is built. `hot` marks the result the chart is about.
- **Résumés:** replace the PDFs in `public/resume/`.

## Links to share

The buttons under the name change the headline, the demo, the projects and the highlighted résumé. Each view has its own link:

- Software: https://ayushsheta2005.github.io/?for=swe
- Machine learning: https://ayushsheta2005.github.io/?for=ml
- Quant: https://ayushsheta2005.github.io/?for=quant

## Run it

```bash
npm install
```

```bash
npm run dev      # local preview
```

```bash
npm run build    # writes dist/
```

## Publish

GitHub Pages serves the `main` branch, which holds only built files. Build here, then replace the files on `main` with the contents of `dist/`. Keep `.nojekyll`, which makes GitHub serve the files as they are.

`public/og.png` is the picture shown when the link is shared. It is a screenshot of the hero at 1200 × 630, so retake it if the hero changes.

## The demos

- `src/components/Cluster.astro` is a toy Raft cluster: elections, heartbeats and log replication. It simplifies the protocol (each heartbeat carries the whole log).
- `src/components/Carry.astro` adds two numbers and shows how often my small transformer gets sums of that length right. The accuracies are measured, the sums are computed by the page.
- `src/components/Book.astro` is a toy order book with random orders.

Under reduced motion they skip the animation and jump to the settled state. Without JavaScript the page shows every project and hides the controls.

Started from [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) by Ryan Fitzgerald (MIT, see `LICENSE.md`).
