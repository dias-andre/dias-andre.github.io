// Writes the React markup into dist/index.html, so the page works without JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const page = new URL('dist/index.html', root)
const { render } = await import(new URL('.ssr/entry-server.js', root))

const template = await readFile(page, 'utf8')
if (!template.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> marker')
await writeFile(page, template.replace('<!--app-->', () => render()))
await rm(new URL('.ssr', root), { recursive: true })
console.log('Prerendered dist/index.html')
