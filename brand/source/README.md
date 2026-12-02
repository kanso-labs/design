# Source

The drawings every logo file is built from.

| File        | What it is                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------- |
| `leaf.svg`  | The mark: a tea leaf drawn in one continuous line, from the stem around the outline and back along the midrib |
| `kanso.svg` | The wordmark's first line: KANSO in Roboto Serif, outlined                                                    |
| `labs.svg`  | Its second line: LABS, at half the size, outlined in `kanso.svg`'s frame                                      |

**The wordmark is Roboto Serif 400**, at optical size 144, width 100 and grade
0, the face kansolabs.org sets its display type in. Its letters are set at a cap
height of 360 units and spaced by their centres, 1.55 cap heights apart, then
outlined and their overlaps merged into one path. Nothing else is changed: to
set a new word or a new spacing, set it in the same instance and outline it the
same way.

**LABS is set in the same instance**, at a cap height of 180 units, half
KANSO's, in `kanso.svg`'s own frame: its cap line is 180 units under KANSO's
baseline, and its letters are spaced by their centres so the L's left edge meets
the K's and the S's right edge meets the O's, 4.53 of its cap heights apart. It
is outlined and merged the same way. `compose.mjs` reads the two drawings as one
name, so moving LABS is a change to this drawing, not to a proportion.
`../scripts/labs.py` sets it again from `kanso.svg` and the brand's copy of
Roboto Serif; `../README.md` says how to run it.

**The leaf** was drawn for this mark in 2026-11, chosen by Rodrigo from the
proposals on the brand page's review, when the brand was its own repository,
kanso-labs/brand. It replaces the hand-drawn leaf of the organization's first
avatar. Its line is drawn heavy enough to stay a whole pixel at 32 px; the small
mark in `public/brand/logo/` thickens it slightly for 16 to 48 px.

The drawings are in the same units, in which KANSO's cap height is 360, so every
proportion in `../scripts/compose.mjs` applies to them as they are.
`npm run brand:compose` lays every lockup, icon and social image out from these
files; nothing else in the repository draws the mark.
