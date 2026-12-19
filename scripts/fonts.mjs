// copies the Roboto fonts from their npm packages into public/fonts (not committed)
import { copyFileSync, mkdirSync } from 'fs'
import { createRequire } from 'module'
import path from 'path'

const require = createRequire(import.meta.url)
const out = path.resolve('public/fonts')
mkdirSync(out, { recursive: true })

for (const [pkg, file, name] of [
  ['@fontsource-variable/roboto', 'roboto-latin-wght-normal.woff2', 'roboto'],
  ['@fontsource-variable/roboto-slab', 'roboto-slab-latin-wght-normal.woff2', 'roboto-slab'],
  ['@fontsource-variable/roboto-mono', 'roboto-mono-latin-wght-normal.woff2', 'roboto-mono'],
]) {
  const dir = path.dirname(require.resolve(`${pkg}/package.json`))
  copyFileSync(path.join(dir, 'files', file), path.join(out, `${name}-latin.woff2`))
  copyFileSync(path.join(dir, 'LICENSE'), path.join(out, `${name}-LICENSE.txt`))
}
