# Guidelines

How to use the Kanso Labs logo. The brand pages,
[design.kansolabs.org/brand](https://design.kansolabs.org/brand), show every
rule here with the files beside it.

## The logo

A tea leaf drawn in one continuous line, and the name KANSO in spaced Roboto
Serif capitals with LABS under it at half their height, spaced to the same
width, ink on paper. It comes in four forms, each in full colour (ink,
`#1a1a1a`), one colour (black, `#000000`) and reversed (white, `#ffffff`):

| Form              | File                    | Use it                                                            |
| ----------------- | ----------------------- | ----------------------------------------------------------------- |
| Horizontal lockup | `kanso-labs-horizontal` | The default: headers, documents, slides, anything wide            |
| Stacked lockup    | `kanso-labs-stacked`    | Square and tall spaces: the avatar, a title page, a sticker       |
| Wordmark          | `kanso-labs-wordmark`   | Very wide, short spaces, or where the leaf is shown nearby        |
| Mark              | `kanso-labs-mark`       | Where the name is already said: an icon, a footer beside the name |
| Mark, small sizes | `kanso-labs-mark-small` | 48 px and under only: favicons, tab and list icons                |

The logo always says Labs. KANSO without LABS under it is not the logo, and no
file of it is kept.

The small mark is the leaf with its line made slightly heavier, so it stays dark
at 16 and 24 px without its inside closing up. Never use it larger than 48 px,
where it reads as heavy.

## Clear space

Leave at least **x** clear on every side of a lockup or the wordmark, where x is
the height of the K. Around the mark alone, leave half the leaf's height.
Nothing comes inside that space: no text, no edge of the page or screen, no
other mark.

## Minimum size

| Form              | On screen               | In print      |
| ----------------- | ----------------------- | ------------- |
| Horizontal lockup | 128 px wide             | 32 mm wide    |
| Stacked lockup    | 96 px wide              | 24 mm wide    |
| Wordmark          | 96 px wide              | 24 mm wide    |
| Mark              | 49 px wide and up       | 12 mm wide    |
| Mark, small sizes | 16 px wide, up to 48 px | Not for print |

These keep the cap of LABS at 6 px or more on screen and 1.5 mm or more in
print, and the cap of KANSO at about 11.5 px, as it was before LABS was added.

## Do

- Use full colour on paper (`#fafafa`) or white.
- Use the reversed logo on night (`#121212`) or another dark, quiet ground it
  reaches at least 3:1 on.
- Use one colour where only black can be printed.
- Scale the files whole, from their corners.

## Don't

- Stretch, squash, skew or rotate it.
- Recolour it, a product's colour included. The logo has no hue.
- Add shadows, glows, outlines, gradients or textures.
- Place it on a busy photograph or pattern.
- Rearrange, resize or redraw its parts, or put the leaf after the name.
- Move LABS, change its size, or set it on the same line as KANSO.
- Use KANSO without LABS, or put any other word in the logo's spaced capitals.
- Retype the wordmark, or set it in another weight, width or spacing. It is
  Roboto Serif 400, but its spacing is part of the logo: use the files.
- Use the small mark above 48 px, or the regular mark below 48 px.

## Products under the brand

Kanso Labs is the maker. A product keeps its own name, and its own mark and
colours if it has them; the Kanso Labs logo appears beside a product only to
sign it, never inside its mark.

**A product with an identity of its own** keeps it: its mark, palette and app
icon are set and shipped from the product's own repository. It never takes the
leaf, and the leaf never takes its colours. Kanso Labs signs it as its
developer: the Google Play and App Store developer name and icon, and "by Kanso
Labs" in an About screen or a site footer, in Roboto Flex, in ink or muted grey.

**Kanso**, the design system, has no logo. It is written in words, in the type
of the page, never in the logo's spaced capitals; see [Names](#names) for the
one signature its own site uses.

**Kanso UI**, Kanso UI for React Native and the organization's other libraries
and tools are part of Kanso Labs rather than products with marks of their own.
They are named in words, "Kanso UI" or "Kanso UI for React Native", with "by
Kanso Labs" under the name on their Storybooks. Their default theme is
kanso-ui's own palette; a library's demo colours are not Kanso Labs colours.

A new product that needs a mark of its own gets one drawn for it, not a
variation of the leaf.

## Names

Three names, and each says one thing.

| Name           | What it is                                                                                                                                        | Write it                                                                                                                                                                         | Never                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **Kanso Labs** | The company and the GitHub organization: the maker of everything else                                                                             | Two words, both capitalised; possessive "Kanso Labs'". In code and addresses, `kanso-labs` and `kansolabs.org`                                                                   | "KansoLabs", "Kanso-Labs", "Kanso" alone for the company                        |
| **Kanso**      | The design language and the design system: principles, foundations, tokens, components and patterns, documented at design.kansolabs.org           | One word, capitalised, in running text; possessive "Kanso's". Where it needs saying, "Kanso, the design system"                                                                  | "KANSO" in text, "Kanso Design", "the Kanso UI design system", "kanso" in prose |
| **Kanso UI**   | The code libraries that implement Kanso: `kanso-ui` for React, `react-native-kanso-ui` for React Native, and `kanso-ui-core`, the data they share | Two words, UI in capitals. The React Native library is "Kanso UI for React Native", the shared data "Kanso UI Core". Package and repository names stay as they are, in code type | "KansoUI", "Kanso-UI", "React Native Kanso UI", "the Kanso UI design system"    |

The Japanese word, _kanso_ (簡素), is set in italics or marked `lang="ja"` where
it means the principle, simplicity through elimination, rather than the design
system.

**Which name goes where.** The company's own surfaces say Kanso Labs and carry
the logo: kansolabs.org, docs.kansolabs.org, the GitHub organization, the brand
pages, the app stores' developer name and icon, package `author` fields,
licences and copyright lines. design.kansolabs.org says Kanso. The libraries'
READMEs, npm pages and Storybooks say Kanso UI, and a library's introduction
says it implements Kanso.

**The leaf goes beside no name but Kanso Labs.** The leaf with a name in spaced
capitals is the logo, and only KANSO LABS goes there. The leaf beside "Kanso"
alone, or beside any other word in those capitals, is never used.

**One signature is the exception: Kanso's own site.** design.kansolabs.org's
header shows the leaf, "Kanso" set in words, in the page's type, and "Design
system by Kanso Labs" under it. The descriptor line is part of the signature:
without it, the leaf beside "Kanso" reads as the logo with Labs taken off. On a
phone the header may drop the descriptor only if "Kanso" stays in words and no
spaced capitals appear. The signature is not used anywhere else.

**"by Kanso Labs" signs a product that has a name of its own**, after that name
and never alone: "<Product>, by Kanso Labs" in an About screen or a site footer,
"Kanso UI" with "by Kanso Labs" under it on a Storybook. It is set in words, in
Roboto Flex, in ink or muted grey, never as part of a logo. On a surface that
already shows the Kanso Labs logo, leave it out: the logo signs it.

**Titles** follow the same split:

| Surface                    | `<title>`                                                           | `og:site_name` |
| -------------------------- | ------------------------------------------------------------------- | -------------- |
| kansolabs.org              | "Kanso Labs"; a page "<Page> · Kanso Labs"                          | Kanso Labs     |
| docs.kansolabs.org         | "<Page> · Kanso Labs docs"; the home page a title of its own        | Kanso Labs     |
| design.kansolabs.org       | Home "Kanso · Design system by Kanso Labs"; a page "<Page> · Kanso" | Kanso          |
| design.kansolabs.org/brand | "Brand · Kanso Labs"                                                | Kanso Labs     |
| The Storybooks             | "<Story> · Kanso UI", "<Story> · Kanso UI for React Native"         | —              |
