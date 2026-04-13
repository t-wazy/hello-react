import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: true,  // 0.0.0.0 でリッスン（Dockerコンテナ外からアクセス可能にする）
    port: 3000,
  },
})
