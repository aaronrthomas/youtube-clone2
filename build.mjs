// build.mjs — run with: node build.mjs
// This bypasses npm to call vite build directly via Node API
// Useful when the shell environment can't find npm

import { createServer, build } from 'vite';
import react from '@vitejs/plugin-react';

console.log('🔨 Starting Vite production build...\n');

try {
  await build({
    plugins: [react()],
    build: {
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-mui': [
              '@mui/material',
              '@mui/icons-material',
              '@emotion/react',
              '@emotion/styled',
            ],
          },
        },
      },
    },
  });
  console.log('\n✅ Build complete! Output is in the dist/ folder.');
} catch (err) {
  console.error('\n❌ Build failed:', err.message);
  process.exit(1);
}
