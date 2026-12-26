import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS
    ? '/Jyothi_Siva_Prasad_Portfolio/'
    : '/',
  plugins: [react()],
})