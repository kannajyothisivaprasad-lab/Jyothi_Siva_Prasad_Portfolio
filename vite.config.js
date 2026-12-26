
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/Jyothi_Siva_Prasad_Portfolio/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
