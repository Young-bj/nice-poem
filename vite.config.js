import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  base: './', // 使用相对路径，确保GitHub Pages部署后资源正确加载
  plugins: [vue()],
  server: {
    port: 5173, // 固定端口为 5173
    strictPort: true, // 严格使用指定端口，若被占用则报错
    allowedHosts: ['localhost', '5c3eba33.r36.cpolar.top', '4baf1d43.r36.cpolar.top'] // 允许的主机名
  }
})
