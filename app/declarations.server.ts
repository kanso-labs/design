import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { gunzipSync } from 'node:zlib'

import { propsOf } from './declarations'

// Where each library's declarations come from as the site builds.
//
// kanso-ui is a dependency, so its own come from node_modules. The native
// library is not: installing it would install React Native and every Expo
// module it lists as a peer, for a site that runs none of them. Its published
// tarball is read instead, at the version below, as the Tokens pages read
// kanso-ui-core's notes. Renovate keeps the version current through the custom
// manager in .github/renovate.json.
export const REACT_NATIVE_KANSO_UI = '0.23.2'

const require = createRequire(import.meta.url)
const web = dirname(require.resolve('@kanso-labs/kanso-ui/package.json'))

const kebab = (name: string) =>
  name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

/** The files of an npm tarball, by path inside its `package/` folder. */
export function untar(archive: Uint8Array) {
  const tar = gunzipSync(archive)
  const files = new Map<string, string>()
  const text = (from: number, length: number) =>
    tar
      .subarray(from, from + length)
      .toString('utf8')
      .replace(/\0.*$/s, '')
  for (let at = 0; at + 512 <= tar.length;) {
    const name = text(at, 100)
    if (!name) break
    const size = parseInt(text(at + 124, 12).trim() || '0', 8)
    const prefix = text(at + 345, 155)
    const type = text(at + 156, 1)
    const path = (prefix ? `${prefix}/${name}` : name).replace(/^package\//, '')
    if (type === '0' || type === '') {
      files.set(path, tar.subarray(at + 512, at + 512 + size).toString('utf8'))
    }
    at += 512 + Math.ceil(size / 512) * 512
  }
  return files
}

let native: Promise<Map<string, string>> | undefined

function nativeFiles() {
  native ??= (async () => {
    const url = `https://registry.npmjs.org/@kanso-labs/react-native-kanso-ui/-/react-native-kanso-ui-${REACT_NATIVE_KANSO_UI}.tgz`
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`${url}: ${response.status} ${response.statusText}`)
    }
    return untar(new Uint8Array(await response.arrayBuffer()))
  })()
  return native
}

/** A kanso-ui component's props, as the installed version declares them. */
export async function webProps(component: string) {
  const file = join(web, 'dist', 'components', kebab(component), 'index.d.ts')
  const text = await readFile(file, 'utf8').catch(() => null)
  return text ? propsOf(text, component) : null
}

/** A react-native-kanso-ui component's props, at the version above. */
export async function nativeProps(component: string) {
  const files = await nativeFiles()
  const text = files.get(`dist/components/${kebab(component)}/index.d.ts`)
  return text ? propsOf(text, component) : null
}
