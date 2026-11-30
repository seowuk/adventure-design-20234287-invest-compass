import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 포트를 5173으로 고정. 이미 쓰는 중이면 다른 번호로 몰래 넘어가지 않고 멈춘다
  // (브라우저 기록은 주소마다 따로라, 번호가 바뀌면 기록이 사라진 것처럼 보인다)
  server: { port: 5173, strictPort: true },
})
