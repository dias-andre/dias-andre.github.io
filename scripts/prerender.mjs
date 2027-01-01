// Writes one static page per language: dist/index.html (English) and dist/pt/index.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const page = new URL('dist/index.html', root)
const { render, meta } = await import(new URL('.ssr/entry-server.js', root))

const template = await readFile(page, 'utf8')
if (!template.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> marker')

function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`dist/index.html does not match ${pattern}`)
  return html.replace(pattern, (_, before, after) => before + value + after)
}

await writeFile(page, template.replace('<!--app-->', () => render('en')))

const { locale, title, description, summary } = meta.pt
let portuguese = template.replace('<!--app-->', () => render('pt'))
portuguese = replace(portuguese, /(<html lang=")[^"]*(")/, locale)
portuguese = replace(portuguese, /(<title>)[^<]*(<\/title>)/, title)
portuguese = replace(portuguese, /(name="description" content=")[^"]*(")/, description)
portuguese = replace(portuguese, /(property="og:description" content=")[^"]*(")/, summary)
portuguese = replace(portuguese, /(property="og:locale" content=")[^"]*(")/, 'pt_BR')
// The Portuguese page is one folder down, so relative asset URLs go up one level.
portuguese = portuguese.replace(/(src|href)="\.\/(assets\/|favicon)/g, '$1="../$2')
await mkdir(new URL('dist/pt/', root), { recursive: true })
await writeFile(new URL('dist/pt/index.html', root), portuguese)

// English used to live in /en/; send old links to the root.
await mkdir(new URL('dist/en/', root), { recursive: true })
await writeFile(
  new URL('dist/en/index.html', root),
  '<!doctype html><html lang="en"><meta charset="UTF-8"><meta http-equiv="refresh" content="0; url=../"><title>André Dias</title><a href="../">André Dias</a>',
)

await rm(new URL('.ssr', root), { recursive: true })
console.log('Prerendered dist/index.html and dist/pt/index.html')
