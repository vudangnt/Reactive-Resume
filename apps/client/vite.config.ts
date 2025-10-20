/// <reference types='vitest' />

import { lingui } from "@lingui/vite-plugin";
import { nxViteTsPaths } from "@nx/vite/plugins/nx-tsconfig-paths.plugin";
import react from "@vitejs/plugin-react";
import { defineConfig, searchForWorkspaceRoot } from "vite";

export default defineConfig({
  cacheDir: "../../node_modules/.vite/client",

  build: {
    sourcemap: true,
    emptyOutDir: true,
    commonjsOptions: {
      include: [/sanitize-html/, /node_modules/],
    },
  },

  define: {
    appVersion: JSON.stringify(process.env.npm_package_version),
    global: 'globalThis',
  },

  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    fs: { allow: [searchForWorkspaceRoot(process.cwd())] },
    hmr: {
      clientPort: 3003,
    },
    proxy: {
      '/artboard': {
        target: 'http://localhost:6173',
        changeOrigin: true,
      },
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },

  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".po": "text",
      },
    },
    include: ['sanitize-html'],
  },

  plugins: [
    react({
      babel: {
        plugins: ["macros"],
      },
    }),
    lingui(),
    nxViteTsPaths(),
    {
      name: 'allow-docker-host',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          // Allow requests from Docker containers by modifying the host header
          if (req.headers.host?.includes('host.docker.internal')) {
            req.headers.host = 'localhost:3003';
          }
          next();
        });
      },
    },
  ],

  test: {
    globals: true,
    environment: "jsdom",
    include: ["src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
  },

  resolve: {
    alias: {
      "@/client/": `${searchForWorkspaceRoot(process.cwd())}/apps/client/src/`,
      path: 'path-browserify',
      url: `${searchForWorkspaceRoot(process.cwd())}/apps/client/src/polyfills/url-stub.js`,
      fs: `${searchForWorkspaceRoot(process.cwd())}/apps/client/src/polyfills/fs-stub.js`,
      'source-map-js': `${searchForWorkspaceRoot(process.cwd())}/apps/client/src/polyfills/source-map-stub.js`,
    },
  },

  ssr: {
    noExternal: ['sanitize-html'],
  },
});
