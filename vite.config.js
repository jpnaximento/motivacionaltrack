import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use VITE_BASE if deploying under a subpath (e.g., GitHub Pages repo name)
const base = process.env.VITE_BASE || '/'

export default defineConfig({
  base,
  plugins: [react()],
})
