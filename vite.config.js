import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  appType: 'mpa',

  // Base URL for GitHub Pages
  base: '/',

  build: {
    // Output directory
    outDir: 'dist',

    // Generate sourcemaps for debugging
    sourcemap: false,

    // Optimize build
    minify: 'oxc',
    target: 'es2020',

    // Chunk size warnings
    chunkSizeWarningLimit: 600,

    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        cv: resolve(import.meta.dirname, 'cv.html'),
        contact: resolve(import.meta.dirname, 'contact.html'),
        colophon: resolve(import.meta.dirname, 'colophon.html'),
        404: resolve(import.meta.dirname, '404.html'),

        // Projects
        'projects-index': resolve(import.meta.dirname, 'projects/index.html'),
        'projects-ai-suite': resolve(import.meta.dirname, 'projects/ai-suite.html'),
        'projects-dicee': resolve(import.meta.dirname, 'projects/dicee.html'),
        'projects-maat': resolve(import.meta.dirname, 'projects/maat.html'),
        'projects-governance-agent-control': resolve(
          import.meta.dirname,
          'projects/governance-agent-control.html',
        ),
        'projects-host-capability-substrate': resolve(
          import.meta.dirname,
          'projects/host-capability-substrate.html',
        ),
        'projects-symmetry-groups': resolve(import.meta.dirname, 'projects/symmetry-groups.html'),
        'projects-scopecam': resolve(import.meta.dirname, 'projects/scopecam.html'),
        'projects-budget-triage': resolve(import.meta.dirname, 'projects/budget-triage.html'),
        'projects-flux': resolve(import.meta.dirname, 'projects/flux.html'),
        experience: resolve(import.meta.dirname, 'experience/index.html'),
        research: resolve(import.meta.dirname, 'research/index.html'),
      },
      output: {
        // Manual chunk splitting for better caching
        manualChunks: undefined,
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },

  // Preview server config
  preview: {
    port: 4173,
    strictPort: false,
    open: true,
  },

  // Dev server config
  server: {
    port: 5173,
    strictPort: false,
    open: true,
  },
})
