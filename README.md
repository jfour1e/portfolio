# portfolio

Personal site of James Fourie, built with [Astro](https://astro.build) (MDX + KaTeX) and deployed to GitHub Pages by GitHub Actions.
Live at **https://jfour1e.github.io/portfolio/**.

## Run it locally

```bash
npm install
npm run dev        # open http://localhost:4321/portfolio/
```

`npm run dev` shows **dashed orange placeholders and TODO boxes** wherever a figure, PDF or note is still missing. None of them appear on the live site. A missing figure is simply left out of the build.

## Publish

1. Push this folder to `main` of the `portfolio` repo.
2. In the repo, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
   The workflow is already in `.github/workflows/deploy.yml`, so **don't** click "Configure" on the Astro card, which would add a second workflow.
3. Every push to `main` rebuilds and redeploys (about 1 minute).

**The `/portfolio` base path.** The site lives under `/portfolio/` because of the repo name. This is set by `base: '/portfolio'` in `astro.config.mjs`.
- In `.astro` and `.ts` files, wrap internal links in `url()`, e.g. `url('/research/')`. Links in the data files are wrapped automatically.
- In `.mdx` text, write internal links with the prefix: `[SSD](/portfolio/projects/statespacedynamics/)`.
- Figures (`<Figure src=...>`) and PDFs are handled for you.
- If you ever rename the repo to `jfour1e.github.io` (or add a custom domain), delete the `base` line and the site moves to the root URL.

## Where things live

| What | File |
|---|---|
| Name, links, email | `src/data/site.ts` |
| Bio, headline | `src/pages/index.astro` |
| Interests, currently / recently read papers, **your takes** | `src/data/reading.ts` |
| Publications, technical notes (PDFs) | `src/data/publications.ts` |
| Research write-ups | `src/content/research/*.mdx` |
| Project write-ups | `src/content/projects/*.mdx` |
| Smaller projects (compact list) | `src/data/other-projects.ts` |
| Colors, fonts, layout | `src/styles/global.css` (variables at the top) |

The front matter in each `.mdx` controls the card: `featured: true` puts it on the home page, `order` sets its position, and `draft: true` hides it.
Inside MDX: `<Figure src="folder/name" n={1} caption="..." wide />`, `<Callout label="...">`, and `<Todo>` (dev-only notes). Math works as `$inline$` and `$$display$$`.

## Figures: names to use

Put each file at exactly this path. `.png`, `.jpg`, `.svg` and `.webp` all work, so only the name matters. Export on a **white background**, ~2000 px wide for full-width figures, with axis labels and units.

| Status | Path (no extension needed) | What it should show |
|---|---|---|
| ✅ included | `figures/sbi/posterior-pairplot` | Posterior pairplot for one simulated session (from repo `npe_outputs/`) |
| ✅ included | `figures/sbi/sbc-rank-histograms` | SBC ranks, redrawn from `npe_outputs/sbc/sbc_ranks.npy` with a 99% uniform band |
| ✅ included | `figures/hedge-drl/crisis-equity-curves` | Fig. 3 from the DRL repo (baked-in title cropped) |
| ✅ included | `figures/hedge-drl/allocation-heatmap-2022` | Fig. 4 from the DRL repo |
| ✅ included | `figures/hedge-drl/hyperparameter-comparison` | Fig. 6 from the DRL repo |
| ⬜ add | `headshot` (in `public/`, not `figures/`) | Square crop of your photo, ≥ 600 px |
| ✅ included | `figures/ssd/lds-benchmark` | JOSS LDS benchmark, redrawn from `benchmark/comparison/results/lds_benchmark_results.csv` (`scripts/lds_bench.py`) |
| ✅ included | `figures/car-crash/county-density-map` | Plotly county density map from page 9 of the DS 110 paper |
| ⬜ add | `figures/bufc/dashboard` | Screenshot of the Dash risk dashboard (also the card thumbnail) |
| ⬜ optional | `figures/bufc/tracking-error` | Rolling realized tracking error vs IWM, Jan–Jun 2026 |
| ⬜ optional | `figures/sbi/parameter-recovery` | Posterior mean ± sd vs true value over many simulated sessions, one panel per parameter |
| ⬜ add | `papers/inverse-wishart-prior.pdf` | Your inverse-Wishart note |
| ⬜ optional | `cv.pdf` (in `public/`) | Adds a “CV (PDF)” link on the home page |

`scripts/` holds the Python used to redraw the SBC and benchmark figures. Paths inside are from the build machine, so pass your own.
