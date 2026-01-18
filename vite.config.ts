import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 关键配置：设置为 './' 可以确保在 GitHub Pages 的子路径下也能正确加载资源
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
});