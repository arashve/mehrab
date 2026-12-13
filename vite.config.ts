import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { cloudflare } from '@cloudflare/vite-plugin';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const projectDirectory = import.meta.dirname;
const arvanStaticBuild = process.env.ARVAN_STATIC_BUILD === '1';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      ...(!arvanStaticBuild ? [cloudflare({ viteEnvironment: { name: 'worker' } })] : []),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error || arvanStaticBuild) {
            return;
          }
          const distDir = path.resolve(projectDirectory, 'dist');
          const clientDir = fs.existsSync(path.resolve(distDir, 'client'))
            ? path.resolve(distDir, 'client')
            : distDir;
          const srcAssets = path.resolve(projectDirectory, 'src/assets');
          const distAssets = path.resolve(clientDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(projectDirectory, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
