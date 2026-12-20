import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// three / R3F are only reached through React.lazy() imports, so Vite splits
// them into on-demand chunks automatically — they never block first paint.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5180, host: '127.0.0.1' },
  build: { chunkSizeWarningLimit: 1200 },
})
