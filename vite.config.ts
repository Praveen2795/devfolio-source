import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import javascriptObfuscator from 'vite-plugin-javascript-obfuscator';
import { blogPlugin } from './plugins/blogPlugin';

export default defineConfig(({ mode }) => {
    const isProduction = mode === 'production';
    
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        // Proxy API requests to backend server in development
        proxy: {
          '/api': {
            target: 'http://localhost:3001',
            changeOrigin: true,
          },
        },
      },
      plugins: [
        react(),
        blogPlugin(),
        // Only obfuscate in production
        isProduction && javascriptObfuscator({
          options: {
            // Balanced settings: good protection without breaking the app
            compact: true,
            controlFlowFlattening: true,
            controlFlowFlatteningThreshold: 0.5,
            deadCodeInjection: true,
            deadCodeInjectionThreshold: 0.3,
            debugProtection: false, // Can cause issues, keep disabled
            disableConsoleOutput: true, // Removes console.log in production
            identifierNamesGenerator: 'hexadecimal',
            renameGlobals: false, // Keep false to avoid breaking React
            rotateStringArray: true,
            selfDefending: false, // Can cause issues with some bundlers
            stringArray: true,
            stringArrayEncoding: ['base64'],
            stringArrayThreshold: 0.75,
            transformObjectKeys: true,
            unicodeEscapeSequence: false,
          },
        }),
      ].filter(Boolean),
      build: {
        // Disable source maps in production to hide source code
        sourcemap: false,
        // Additional minification settings
        minify: 'terser',
        terserOptions: {
          compress: {
            drop_console: true, // Remove console.log statements
            drop_debugger: true, // Remove debugger statements
          },
          mangle: {
            safari10: true,
          },
        },
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
