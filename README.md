# Internship Dashboard

A responsive internship dashboard built with Next.js, React, TypeScript, and Tailwind CSS. It includes a project overview with status summaries, a contact section, and light and dark theme color tokens.

## Requirements

- Node.js
- pnpm (the package manager configured for this project)

## Run locally

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm lint` | Run ESLint |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |

## Project structure

- `app/page.tsx` — dashboard page
- `app/components/` — page sections and reusable UI components
- `app/components/UI/Input.tsx` — reusable, accessible input field
- `app/globals.css` — global styles and light/dark theme tokens

## Auditing

For more representative Lighthouse performance results, audit in a clean browser profile or Incognito window with extensions disabled. Existing site data, including IndexedDB data, can also affect measurements.
