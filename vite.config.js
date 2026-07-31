import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  plugins: [viteSingleFile()],
  base: './',
  publicDir: false,
  server: {
    port: 8080,
    open: false,
  },
  build: {
    assetsInlineLimit: Infinity,
    cssCodeSplit: false,
    modulePreload: false,
    target: 'es2018',
    minify: 'terser',
    terserOptions: {
      format: {
        comments: false,
      },
      compress: {
        drop_console: true,
        drop_debugger: true,
        passes: 1,
      },
    },
  },
});
