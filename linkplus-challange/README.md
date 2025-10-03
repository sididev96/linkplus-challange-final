# Linkplus User Management Challenge

A lightweight React application for browsing and locally managing users sourced from the JSONPlaceholder API. Remote data is treated as read-only; create, update, and delete are simulated client-side with persistence via `localStorage`.

## Features

- Fetch & cache users (with synthetic `createdAt` timestamps for newest-first ordering)
- Local create / edit / delete (no network writes)
- Search (debounced) across name, email, company
- Sorting: newest, name/email/company (asc/desc)
- Client-side pagination with range indicator
- User detail view with address + map link
- Responsive table (collapses to mobile-friendly cards)
- Dark / light theme with system preference detection & persistence
- Basic form validation (required name, rudimentary email format)
- Accessible semantics (table headers, focus styles, loader status)
- Jest + React Testing Library smoke coverage

## Tech Stack

- React (CRA / react-scripts)
- React Router (v6)
- Context + reducer state management (Users & Theme)
- localStorage persistence (users cache + theme)
- Plain CSS with design tokens (CSS custom properties)

## Project Structure

```
src/
  api/            # Fetch helpers
  components/     # Reusable UI + feature components
  context/        # Users & Theme providers
  pages/          # Route-level screens
  routes/         # Routing config
  styles/         # Global styles & tokens
  __tests__/      # Test files
```

## Getting Started

```bash
npm install
npm start
```

The development server runs on http://localhost:3000.

## Available Scripts

```bash
npm start       # Run dev server
npm test        # Run test suite (watch mode via interactive prompt)
npm run build   # Production build
```

## Data & Persistence

- Initial GET loads users from JSONPlaceholder and decorates each with `createdAt`.
- Cache key: `users-cache` in `localStorage`.
- Mutations update context state + rewrite cache.

## Theming

- Stored under `app-theme` in `localStorage`.
- First visit: falls back to system `prefers-color-scheme`.
- Toggle lives in the top-right of the app shell.

## Validation

Currently minimal (presence + basic email pattern). Can be hardened with a schema library (zod / yup) if needed.

## Limitations / Trade-offs

- No server-side persistence (challenge scope choice).
- Limited test coverage (only smoke + basic state cases).
- No query parameter sync for search/sort/page.
- No optimistic undo or toast notifications.

## Potential Enhancements

- Add routing query sync (e.g. `?page=2&sort=name-asc&search=...`).
- Expand tests (CRUD lifecycle, pagination edge cases, theme persistence).
- Introduce confirmation modal for destructive actions.
- Add error boundary + retry/backoff logic for fetch failures.
- Replace inline style objects with utility classes for consistency.

## Accessibility Notes

- Loader announced with `role="status"`.
- Keyboard focus styles visible and high contrast.
- Table semantics preserved; mobile layout uses data-label attributes for clarity.

## Production Build

Create an optimized bundle:

```bash
npm run build
```

Outputs hashed assets under `build/` suitable for static hosting (Netlify, Vercel, S3, etc.).

## License / Usage

Provided for internal challenge / evaluation purposes.

## Author Notes

Implementation favors clarity over abstraction. Local-only mutations and timestamp synthesis were pragmatic choices to simulate realistic UX without backend writes.
