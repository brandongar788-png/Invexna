import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(), // Tailwind v4: use the dedicated Vite plugin (faster than PostCSS)
    react(),
  ],
});
