import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative URLs let the build be hosted at a domain root or in a subfolder.
  base: './',
  plugins: [react()],
})
