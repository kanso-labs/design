import { reactRouter } from '@react-router/dev/vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

import { demoProductThemes } from '@kanso-labs/kanso-ui-core/themes'

import { schemes } from './app/schemes.ts'
import { productColours } from './app/tokens.ts'

// Writes app/styles/generated/tokens.css from the installed kanso-ui's
// tokens.css before anything reads it, in a form the site's theme switch can
// pin (see app/schemes.ts), with the sample product colour, violet, under
// `data-product="violet"`. The file is ignored by git: it is the build's.
function kansoTokens(): Plugin {
  return {
    config() {
      const require = createRequire(import.meta.url)
      const source = readFileSync(
        require.resolve('@kanso-labs/kanso-ui/tokens.css'),
        'utf8',
      )
      const target = join(
        import.meta.dirname,
        'app/styles/generated/tokens.css',
      )
      mkdirSync(dirname(target), { recursive: true })
      writeFileSync(
        target,
        schemes(source, {
          colours: productColours(
            demoProductThemes.violet.productTheme.changes,
          ),
          name: 'violet',
        }),
      )
    },
    name: 'kanso-tokens',
  }
}

export default defineConfig({
  plugins: [kansoTokens(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  ssr: {
    // kanso-ui's entry imports its own compiled stylesheet. Left external, that
    // import reaches Node as a bare `.css` while the page is prerendered, and
    // Node has no loader for it. Bundling the package lets Vite's CSS pipeline
    // take the import instead.
    noExternal: ['@kanso-labs/kanso-ui'],
  },
})
