# Portfolio

Personal portfolio of André Dias, built with React and Vite and prerendered to static HTML. The page is available in English (`/`) and Portuguese (`/pt/`).

## Development

```bash
npm install
npm run dev
```

To show an e-mail address in the contact section, copy `.env.example` to `.env.local` and set `VITE_CONTACT_EMAIL`. Hosting services need the same variable at build time.

## Build

```bash
npm run build
npm run preview
```

The build refreshes the GitHub data, checks types, bundles the site and writes the rendered page to `dist/`, which any static host can serve.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`, which can also be run by hand from the Actions tab.

In the repository settings:

- **Pages → Build and deployment → Source** must be **GitHub Actions**.
- To show the e-mail address, add an Actions variable named `VITE_CONTACT_EMAIL` under **Secrets and variables → Actions → Variables**.

## Content

| File | What it holds |
| --- | --- |
| `src/data/content.ts` | Links, biography, journey, awards and projects |
| `src/data/stack.ts` | Technologies |
| `src/data/repos.json` | GitHub user and the repositories to read |
| `src/data/github.json` | Generated snapshot of the GitHub data |

Texts that differ by language are written as `{ pt, en }`; a plain string is used for both.

To add a repository, list it in `repos.json` and add a project with the same `repo` name to `content.ts`.

`npm run github` updates only the snapshot. If GitHub is unavailable, the build uses the last one. `GITHUB_TOKEN` is optional and raises the API rate limit.

## Credits

The visual design is inspired by the portfolio of [Arthur Duarte](https://github.com/ad2486).
