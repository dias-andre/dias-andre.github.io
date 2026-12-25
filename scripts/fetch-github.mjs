// Refreshes src/data/github.json with public repository data from GitHub.
// If GitHub cannot be reached, the build goes on with the committed snapshot.
import { readFile, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const output = new URL('src/data/github.json', root)
const { user, repos } = JSON.parse(await readFile(new URL('src/data/repos.json', root), 'utf8'))

const headers = { Accept: 'application/vnd.github+json' }
// Optional, only raises the API rate limit.
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function get(path) {
  const response = await fetch(`https://api.github.com/repos/${user}/${path}`, {
    headers,
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`)
  return response.json()
}

try {
  const entries = await Promise.all(
    repos.map(async (name) => {
      const [repo, languages] = await Promise.all([get(name), get(`${name}/languages`)])
      if (repo.private) throw new Error(`${name} is private and must not be published`)
      return [
        name,
        {
          url: repo.html_url,
          stars: repo.stargazers_count,
          createdAt: repo.created_at,
          pushedAt: repo.pushed_at,
          languages,
        },
      ]
    }),
  )
  await writeFile(output, `${JSON.stringify(Object.fromEntries(entries), null, 2)}\n`)
  console.log(`GitHub: ${entries.length} repositories updated`)
} catch (error) {
  await readFile(output).catch(() => {
    throw new Error(`GitHub failed and there is no snapshot: ${error.message}`)
  })
  console.warn(`GitHub: ${error.message}. Using the existing snapshot.`)
}
