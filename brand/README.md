# The Kanso Labs brand: sources and scripts

The drawings the Kanso Labs logo is built from, and the scripts that build every
logo, icon and social image from them, with the brand's archive. What they write
goes straight into [`public/brand/`](../public/brand), which the site serves at
[design.kansolabs.org/brand](https://design.kansolabs.org/brand), so running
them updates the served files in place.

The brand was its own repository, kanso-labs/brand, published at
brand.kansolabs.org, until 2026-12; this folder holds everything it needed to
regenerate its files.

| Path                  | What it is                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------ |
| `source/leaf.svg`     | The leaf, the mark: a tea leaf in one continuous line                                      |
| `source/kanso.svg`    | The wordmark's first line: KANSO in Roboto Serif 400, outlined                             |
| `source/labs.svg`     | Its second line: LABS at half the cap height, drawn in `kanso.svg`'s frame                 |
| `source/README.md`    | How the two words were set and the leaf drawn                                              |
| `scripts/assets.ts`   | The manifest: every form, version, master and PNG, and what each is for; the pages read it |
| `scripts/compose.mjs` | Lays out every SVG master from the drawings, and holds the proportions                     |
| `scripts/render.mjs`  | Renders every PNG and `favicon.ico` from the masters, with resvg                           |
| `scripts/contrast.ts` | Every contrast pair the brand uses, checked against WCAG AA                                |
| `scripts/build.mjs`   | Runs the contrast check, writes the old logo names, the site's icons and the archive       |
| `scripts/paths.mjs`   | Where the scripts read (`source/`) and write (`public/brand/`)                             |
| `scripts/labs.py`     | Sets LABS again from `kanso.svg` and Roboto Serif, writing `source/labs.svg`               |
| `scripts/setword.py`  | Sets a word in Roboto Serif and outlines it, for `labs.py`                                 |

The rest of `public/brand/` is kept as it is rather than built: the palette in
`colors/`, the guidelines, the type notes and the web fonts in `typography/`,
and `LICENSE.md`.

## Licence

The brand is not open source.
[`public/brand/LICENSE.md`](../public/brand/LICENSE.md) covers this folder as it
did kanso-labs/brand: the drawings in `source/` are brand assets, Kanso Labs'
own, and the scripts in `scripts/` are under the MIT License. The repository's
own MIT licence does not cover the brand.

## Commands

Run them from the repository's root, after `npm ci`:

| Task    | Command                 | What it does                                                                      |
| ------- | ----------------------- | --------------------------------------------------------------------------------- |
| Compose | `npm run brand:compose` | Rewrites every SVG master in `public/brand/` from `brand/source/`                 |
| Render  | `npm run brand:render`  | Rewrites every PNG and `favicon.ico` from the masters                             |
| Build   | `npm run brand:build`   | Checks the contrast pairs, writes the old names, the site's icons and the archive |
| All     | `npm run brand`         | The three in order: what to run after any change to a drawing or a proportion     |

`Lint` runs all three and fails if they change any file under `public/brand/`,
so an output that does not match its source, or an output edited by hand, cannot
reach `main`.

## Changing the brand

**Never edit a master, a PNG or the archive by hand.** Change a drawing, a
proportion or the manifest, run `npm run brand`, and commit what it wrote. resvg
draws without system fonts and the same on every platform, which is what makes
the check stable; a resvg update that changes its antialiasing shows up as a
diff of every PNG, and the fix is to commit the new renders.

- **The logo**: the drawings are in `source/`, and the lockups' proportions in
  `compose.mjs`. To move or respace LABS, change `labs.py` and run it, then
  `npm run brand`. It needs Python 3 with fontTools, brotli and skia-pathops
  (`pip install fonttools brotli skia-pathops`):

  ```shell
  python brand/scripts/labs.py
  ```

- **A social image or an icon**: its layout is in `compose.mjs`, by its master's
  name, and its sizes are in `assets.ts`. A new one goes in both; the pages list
  it with its downloads from `assets.ts`, without a change to a page.
- **A new form or version of the logo**: add it to `assets.ts`, then
  `npm run brand`. The Logo page and the archive pick it up.
- **The palette**: `public/brand/colors/palette.json`. `npm run brand:build` and
  the site's prerender both fail on a pair below its threshold, from
  `contrast.ts`. `colors/README.md` lists the same pairs with their ratios.

## The assets

**Everything is built from the drawings in `source/`**: the leaf, drawn for this
mark, and the wordmark, KANSO set in Roboto Serif 400 at optical size 144 and
outlined, with LABS under it. The drawings share units in which KANSO's cap
height is 360, and every proportion in `compose.mjs` is written in them. KANSO
and LABS are drawn in one frame, so `compose.mjs` lays them out as they are
drawn, as one name.

**The logo says Labs since 2026-12**, when Kanso became the name of the design
system and Kanso Labs stayed the company's. Rodrigo chose LABS under KANSO, at
half its cap height and spaced to its width, over KANSO LABS on one line. Every
form was renamed `kanso-labs-*` then, the mark too, and no KANSO-only file is
kept. **The old names keep answering**: `brand:build` writes each of the 78
`kanso-*` files the logo had as a copy of the `kanso-labs-*` file that replaced
it, so a link to an old address lands on today's logo. The archive holds only
the new names.

**This mark replaced the organization's first one in 2026-11**, a hand-drawn
leaf over KANSO in a serif no one could name, which existed only as rasters.
Rodrigo chose the new leaf and the Roboto Serif wordmark from proposals drawn
for the purpose; the proposals were not kept.

**The proportions are the first lockups'.** Stacked, the leaf sits 230 units
(0.64 cap) over the wordmark, centred on it; side by side, 260 units (0.72 cap)
before the K, centred on the name's two lines. The leaf is 1.32 cap heights
tall, as the first leaf was. LABS's cap is 180 units, half KANSO's, and its cap
line sits 180 units under KANSO's baseline.

**The small mark keeps the line dark at 16 and 24 px.** It is the leaf with a
12-unit stroke of its own colour around the fill, a quarter of the line, little
enough that the leaf's inside stays open. It is used at 48 px and under only,
which is why `forms` renders it only at 16 to 48. The favicon and the raster
favicons use it; every larger icon uses the regular mark.

**Full colour is ink, `#1a1a1a`, because the mark has no hue.** One colour is
`#000000` for print, and reversed is `#ffffff`. A dark scheme sets words in
`#ececec`, but the logo stays white.

**The Play header and every social image on a ground of its own are RGB without
alpha**: the cards, the GitHub social preview, the OAuth logo and the banners.
The Play Console refuses a header with an alpha channel, and the others have
nothing to show through. `render.mjs` re-encodes each image marked
`alpha: false` itself, since resvg writes only RGBA.

**The archive is the same bytes on every build.** `build.mjs` sorts its entries
and dates each one 2026-12-02, so `Lint` can check it is up to date.

**The site's root icons and social card are copies.** `public/favicon.ico`,
`favicon.svg`, `apple-touch-icon.png`, the four `icon-*.png` and
`og-card-1200x630.png` are the brand's files under the paths browsers and
crawlers look for, and so are `public/brand/`'s three root icons. `brand:build`
copies them, so `Lint` covers them too, and `app/brand.test.ts` holds them to
the brand's.
