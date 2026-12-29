import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // 한국어(/)와 일본어(/ja) 두 페이지를 만든다
  build: { rolldownOptions: { input: { ko: 'index.html', ja: 'ja/index.html' } } },
})
