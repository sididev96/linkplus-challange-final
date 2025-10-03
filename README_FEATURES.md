# User Management App (Linkplus Challenge)

A polished React (CRA) application implementing a local CRUD user management interface over the JSONPlaceholder Users API (read-only upstream, simulated writes locally).

## ✨ Features

- Fetch + cache users (localStorage) with createdAt timestamps
- Add / Edit / Delete (simulated locally)
- Newest-first default ordering (sortable by name/email/company)
- Debounced search (name, email, company)
- Client-side pagination with range indicator
- User detail view (address, map link)
- Responsive table -> stacked cards on small screens
- Dark/Light mode with persistence & system preference detection
- Form validation (basic) with inline errors
- Accessible focus styles, semantic table + labels
- Tests (smoke + list empty state) using React Testing Library

## 🗂 Structure

```
src/
  api/         API fetch helpers
  components/  Reusable UI + feature components
  context/     State providers (Users + Theme)
  pages/       Route-level screens
  routes/      Router config
  styles/      Global design tokens & styles
```

## 🧪 Scripts

| Command       | Purpose                     |
| ------------- | --------------------------- |
| npm start     | Dev server (port 3000)      |
| npm test      | Run tests (Jest + RTL)      |
| npm run build | Production build (minified) |

## 🚀 Getting Started

```bash
npm install
npm start
```

The app will load users, store them in localStorage, and allow local CRUD operations.

## 🌓 Theming

The theme toggle (top-right) persists preference in localStorage under `app-theme`. Available: light, dark (auto-detect on first visit if none stored).

## ♻️ Local Persistence

- Initial fetch populates cache: `users-cache` in localStorage.
- Add/Edit/Delete mutate context + rewrite cache.

## 🔐 Notes / Limitations

- Upstream JSONPlaceholder is read-only; network writes are intentionally not attempted.
- Form validation is minimal (email + required name). For production, consider a schema validator (e.g., zod / yup).

## 🧩 Possible Enhancements

- Toast notifications
- URL query param sync (page, search, sort)
- More tests: CRUD flow, pagination, dark mode snapshot
- Optimistic undo for deletes
- Error boundaries + retry logic

## 📦 Bundle (Production)

Built with `react-scripts` (CRA). Output example (after gzip): ~72 kB main JS, ~2 kB CSS.

## 🛡 Accessibility Checklist

- Focus outline visible (custom focus ring)
- Buttons use semantic <button>
- Table headers properly defined
- Loader has role="status" with polite region

## 📝 License

Internal challenge / educational usage.
