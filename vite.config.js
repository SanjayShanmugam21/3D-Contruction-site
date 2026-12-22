import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SUPPORTED_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

/**
 * Custom Vite plugin that automatically scans `public/frames/` at build/dev time
 * and exposes a sorted list of frame paths via the virtual module
 * `virtual:frame-manifest`.
 *
 * This avoids hardcoding frame counts or file extensions, and guarantees the
 * original chronological order is preserved for any number of frames.
 */
function frameSequencePlugin() {
  const virtualModuleId = 'virtual:frame-manifest';
  const resolvedVirtualModuleId = `\0${virtualModuleId}`;
  const framesDir = path.resolve(__dirname, 'public', 'frames');

  const scanFrames = () => {
    if (!fs.existsSync(framesDir)) {
      return [];
    }

    return fs
      .readdirSync(framesDir)
      .filter((fileName) => {
        const ext = path.extname(fileName).toLowerCase();
        return SUPPORTED_EXTENSIONS.has(ext);
      })
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
      )
      .map((fileName) => `frames/${fileName}`);
  };

  return {
    name: 'frame-sequence-manifest',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
      return null;
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const frames = scanFrames();
        return `
          export const framePaths = ${JSON.stringify(frames)};
          export const frameCount = ${frames.length};
        `;
      }
      return null;
    },
    configureServer(server) {
      if (fs.existsSync(framesDir)) {
        server.watcher.add(framesDir);
      }
      const reloadManifest = (filePath) => {
        if (filePath.startsWith(framesDir)) {
          const mod = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', reloadManifest);
      server.watcher.on('unlink', reloadManifest);
    },
  };
}

export default defineConfig({
  plugins: [react(), frameSequencePlugin()],
  server: {
    port: 5173,
    open: false,
  },
});
