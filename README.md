# design.kansolabs.org

The documentation site of Kanso, Kanso Labs' design language: its principles,
foundations, tokens, components and patterns, at
[design.kansolabs.org](https://design.kansolabs.org/). Its Brand section,
[design.kansolabs.org/brand](https://design.kansolabs.org/brand), holds the
Kanso Labs brand, which used to be brand.kansolabs.org.

It is a prerendered [React Router](https://reactrouter.com/) site built with
[kanso-ui](https://github.com/kanso-labs/kanso-ui), served by GitHub Pages. Its
words are the Kanso design system's own, and its tokens, props and components
are read from kanso-ui and react-native-kanso-ui as it builds.
[AGENTS.md](AGENTS.md) says how it is put together.

## Develop

```shell
npm ci
npm run dev
```

`npm run build` prerenders every page into `build/client`, and
`npm run test:pages` checks each one with Playwright and axe.

## Licence

MIT. See [LICENSE.md](LICENSE.md). The Kanso Labs brand in `public/brand/` is
the exception: it is Kanso Labs' own and not open source, under
[its own licence](public/brand/LICENSE.md), and its fonts are under the SIL Open
Font License.
