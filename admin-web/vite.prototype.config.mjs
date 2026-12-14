import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const local = (name) => fileURLToPath(new URL(name, import.meta.url));
export default defineConfig({
  root: local('./'),
  plugins: [react()],
  build: { rollupOptions: { input: [local('./index.html'), local('./vista-prueba.html')] } },
});
