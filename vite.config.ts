import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

const __APP_BUILD_ID__ = JSON.stringify(Date.now().toString());

function versionFilePlugin(): Plugin {
  return {
    name: 'write-version-json',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(distDir)) {
        fs.mkdirSync(distDir, { recursive: true });
      }
      const versionPath = path.join(distDir, 'version.json');
      const payload = JSON.stringify({ buildId: JSON.parse(__APP_BUILD_ID__) }, null, 2);
      fs.writeFileSync(versionPath, payload, 'utf-8');
    },
  };
}

export default defineConfig({
  base: './',
  define: {
    __APP_BUILD_ID__,
  },
  plugins: [react(), versionFilePlugin()],
});
