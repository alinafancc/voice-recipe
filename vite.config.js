import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // 👇 加上這行，這裡的名稱必須跟你的 GitHub Repository 名稱一模一樣！
  base: '/voice-recipe/', 
})