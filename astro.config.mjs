import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { sitio } from './src/sitio.ts';

// Si la dirección incluye una carpeta (por ejemplo, GitHub Pages), los enlaces la respetan.
// SITIO_URL permite publicar el mismo código en dos direcciones (ver README).
const direccion = process.env.SITIO_URL || sitio.url;
const url = direccion ? new URL(direccion) : undefined;

export default defineConfig({
  site: url?.origin,
  base: url?.pathname ?? '/',
  vite: { plugins: [tailwindcss()] },
});
