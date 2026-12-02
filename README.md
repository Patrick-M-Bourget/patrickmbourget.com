# patrickmbourget.com

Personal site: product leadership, design and audio. Astro, deployed on Vercel from `master`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Where things live

| What | File |
|---|---|
| Design system: colour, type and spacing tokens, component classes | `src/styles/site.css` |
| Page shell: head, header, footer, analytics | `src/layouts/Base.astro` |
| Nav, LinkedIn link, Spotify playlist IDs | `src/data/site.ts` |
| Work entries: companies, roles, products, images, links | `src/data/work.ts` (images in `public/work/`) |
| The Morning Bounce issues | `src/content/digest/YYYY-MM-DD.md` |
| Digest format and writing rules | `docs/digest-format.md` |

### Pages

- `/` home · `/work` and `/work/<slug>` · `/digest`, `/digest/<date>` and `/digest/rss.xml` · `/audio` · `/about`
- `/arcade` is the hidden CacheDrop game, linked only from the drop icon in the footer.
- Old product URLs redirect to their company page (`astro.config.mjs`).

## Common edits

- **Add a work entry or product:** edit `src/data/work.ts`. A product without an `image` shows a labelled placeholder tile.
- **Change the accent colour:** `--accent` in `src/styles/site.css`.
- **Change the playlists:** edit them in Spotify; the embeds update on their own. To swap playlists, change the IDs in `src/data/site.ts`.
- **Publish a digest issue:** add one Markdown file per day, before 8 am ET. The build fails on a file that doesn't match the schema in `src/content.config.ts`, so a broken issue never goes live.

## Link previews

`public/og.png` is the default share card. Company pages use their own image.
