import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { langFromPath, meta } from './i18n'
import './styles.css'

const root = document.getElementById('root')!
const lang = langFromPath(location.pathname)
// The build already writes these; this covers the dev server.
document.documentElement.lang = meta[lang].locale
document.title = meta[lang].title

const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
)

// The production page is prerendered; the dev server starts with an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
