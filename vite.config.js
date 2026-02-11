import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        rollupOptions: {
            output: {
                entryFileNames: 'app.js',
                assetFileNames:  'assets/[name][extname]'
            }
        },
        outDir: 'dist',
        emptyOutDir: true
    }
});