# React 18 Todo App

A production-quality Todo app built with React 18, Vite, and modern hooks.

## React 18 Features Used

| Hook / API | Purpose |
|---|---|
| `ReactDOM.createRoot()` | New React 18 root mounting API |
| `useTransition` | Non-urgent state updates for smooth UI |
| `useMemo` | Memoized filtered list and stats |
| `useCallback` | Stable event handler references |
| `useId` | Accessible label/input ID generation |
| `React.memo` | Skip re-renders on unchanged props |
| `React.StrictMode` | Catch side effects in development |

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── components/
│   ├── TodoInput.jsx
│   ├── TodoItem.jsx
│   ├── FilterTabs.jsx
│   └── EmptyState.jsx
└── hooks/
    └── useTodos.js
```

## Open in StackBlitz

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/bharathnice2025-collab/react18-todo)
