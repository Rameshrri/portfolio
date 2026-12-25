import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
  // A public PDF still needs an explicit review before linking to it.
  define: existsSync('public/ramesh-r-resume.pdf')
    ? {}
    : {
        'import.meta.env.VITE_REVIEWED_RESUME': 'undefined',
      },
  server: {
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem,key,p12,pfx,cer,der}',
        '.npmrc',
        '.yarnrc.yml',
        '**/.git/**',
        '**/_private/**',
        'PORTFOLIO-PROMPTS.md',
        'Ramesh-Portfolio-Guide.html',
      ],
    },
  },
})
