# Principles

Five rules decide every case this system does not spell out. When two of them pull apart, the earlier one wins.

## 1. One thing at a time

A screen has one job, and the thing that needs the person now is shown first and larger than the rest. In a Kanso product that is the spotlight card: the late item, with the action that completes it as the biggest control on the screen. A queue behind it ("Now · 1 of 3") says there is more without showing it all.

- Do give the spotlight the product colour and one main action.
- Don't put two spotlights, or two accent buttons, on one screen. In Kanso UI today that means one `filled` `Button` per screen; SpotlightCard is coming.

## 2. Shape is the type, fill is the state

Kinds of thing are told apart by shape, and their state by fill, so nothing depends on colour. A product maps its four kinds to the four marks: a circle, a pill, a diamond and a square. Filled ink is done, an outline is next, `caution` is late, `accent` is now. The label next to the mark always says it in words too.

- Do keep a kind's shape the same in every view: the list, the table, the summary and the empty state.
- Don't recolour marks by kind. Colour is for state and attention.

## 3. The number is the hero

People open a product for a number: what the total is, how much is left, how much is done. One figure per screen is set in `t-hero`, the voice face at 52px. Every other figure is set in Roboto Mono so it lines up, with its unit and its sign.

- Do write `€241.86`, `+106.20`, `−11.95`, `50 / 100 min`, in the person's locale.
- Don't style numbers by colour alone: a `+` and a `−` carry the meaning, and `positive` only repeats it. `Currency`'s `sign` and `tone` props write both.

## 4. Calm in colour, expressive in form

Ink, paper and soft layers carry the structure. Cards lift with a shadow instead of borders, and lists sit flat on paper with hairlines. Colour is kept for what changes or needs action. The expression lives in shape and motion, the part of Material 3 Expressive Kanso keeps:
- a pressed control tightens its corners and springs back;
- a selected toggle trades round for square;
- the pressed button in a group widens while its neighbours give way;
- the FAB menu and the spotlight card move on springs.

Sizes stay at a human scale: buttons go up to 56px.

- Do let shape and motion confirm what the person did. A press that answers back needs no extra colour.
- Do let white space separate groups before reaching for a `Separator`.
- Don't decorate: no gradients, no coloured side bars on cards, no illustrations or emoji, and no motion that explains nothing.
- Don't reach for Material 3 Expressive's 96px and 136px buttons. The largest button is 56px.

## 5. Accessible by construction

Colours start from a contrast target, not from a swatch: text pairs reach 4.5:1, marks, borders and the focus ring 3:1, in both themes. Controls are 48px on phones. Every gesture has a button. Motion respects the reader's settings. React Aria gives every component its keyboard, focus and screen-reader behaviour.

- Do read the ratio in a colour token's note before using it on a new ground.
- Don't ship a pair that only works in one theme.
