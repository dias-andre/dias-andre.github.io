// Writes one static page per language: dist/index.html (Portuguese) and dist/en/index.html.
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

await writeFile(page, template.replace('<!--app-->', () => render('pt')))

const { locale, title, description, summary } = meta.en
let english = template.replace('<!--app-->', () => render('en'))
english = replace(english, /(<html lang=")[^"]*(")/, locale)
english = replace(english, /(<title>)[^<]*(<\/title>)/, title)
english = replace(english, /(name="description" content=")[^"]*(")/, description)
english = replace(english, /(property="og:description" content=")[^"]*(")/, summary)
english = replace(english, /(property="og:locale" content=")[^"]*(")/, 'en_US')
// The English page is one folder down, so relative asset URLs go up one level.
english = english.replace(/(src|href)="\.\/(assets\/|favicon)/g, '$1="../$2')
await mkdir(new URL('dist/en/', root), { recursive: true })
await writeFile(new URL('dist/en/index.html', root), english)

await rm(new URL('.ssr', root), { recursive: true })
console.log('Prerendered dist/index.html and dist/en/index.html')
