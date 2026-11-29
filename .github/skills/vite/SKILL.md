---
name: vite
description: Vite build tool configuration, plugin API, SSR, and migration guidance. Use when working with vite.config.ts, Vite plugins, development servers, builds, or SSR.
metadata:
  author: Anthony Fu
  version: "2026.9.25"
---

# Vite

Vite is the build tool and development server for this project.

## Preferences

- Prefer TypeScript and `vite.config.ts`.
- Use ESM syntax.
- Keep build configuration and aliases centralized.
- Use the official `@vitejs/plugin-react` integration.

## Common Configuration

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': '/src' } },
  server: { port: 3000 },
  build: { target: 'esnext', outDir: 'dist' },
})
```

## CLI

```bash
npm run dev
npm run build
npm run preview
```

## Features

- Use `import.meta.env` for environment variables and expose only `VITE_*` variables to browser code.
- Use `import.meta.glob()` only for intentional dynamic module discovery.
- Keep assets importable and respect Vite asset query modes (`?raw`, `?url`).
- For library or SSR work, account for `ssrLoadModule`, middleware mode, and environment APIs.
