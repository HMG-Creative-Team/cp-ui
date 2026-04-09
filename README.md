# cp-ui

Static UI prototype for the career portal job search experience. Use it locally to adjust layouts, components, and styles before integrating with your backend.

## Requirements

- [Node.js](https://nodejs.org/) 18+ (20 LTS recommended)

## Setup

```bash
npm install
```

## Commands

| Command | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server (default: http://localhost:5173) |
| `npm run build` | Typecheck and production build to `dist/` |
| `npm run typecheck` | TypeScript check only |
| `npm run lint` | ESLint |
| `npm run preview` | Serve the production build locally |

## Project layout

- `src/App.tsx` — Top-level navigation state and mock job data
- `src/components/` — Page sections and shared UI
- Data is **mock-only**; there is no API layer yet

## Integrating with a real app

Replace mock data in `App.tsx` (and any page-level mocks) with API calls or shared state, and introduce routing (for example React Router) when you wire multiple URLs.
