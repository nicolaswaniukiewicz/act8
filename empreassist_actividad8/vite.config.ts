import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src', // Esto le dice a Vite que el proyecto "empieza" en la carpeta src
  build: {
    outDir: '../dist', // Necesario para que la carpeta de salida esté afuera de src
  }
});