import mdx from '@mdx-js/rollup';
import react from '@vitejs/plugin-react';
import remarkGfm from 'remark-gfm';
import { defineConfig, type PluginOption } from 'vite';

const base = process.env.VITE_BASE_PATH?.trim() || '/';

export default defineConfig({
  plugins: [
    {
      enforce: 'pre',
      ...mdx({ jsxImportSource: 'react', remarkPlugins: [remarkGfm] }),
    } as PluginOption,
    react(),
  ],
  base,
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    manifest: true,
    sourcemap: false,
  },
});
