import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production page is prerendered; the dev server starts with an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
