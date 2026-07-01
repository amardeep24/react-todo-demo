# React Todo Demo

A minimal todo app for teaching React fundamentals. Three git branches cover the reference implementation, hands-on exercises, and advanced patterns.

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Branches

| Branch | Purpose |
|--------|---------|
| `demo` | Complete reference app with explanatory comments |
| `exercise` | Starter files with TODO hints for learners |
| `advanced` | Part 2: Context, useRef, useCallback, and Enter key |

### First-time setup (creates all branches)

If you cloned this repo and only see one branch, run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup-branches.ps1
```

Or on macOS/Linux:

```bash
bash scripts/setup-branches.sh
```

Then switch branches as needed:

```bash
git checkout demo
git checkout exercise
git checkout advanced
```

## Concepts on the demo branch

| Concept | Where to look |
|---------|----------------|
| JSX | All files in `src/components/` |
| Props | `App.jsx` → `TodoApp.jsx` → `TodoList.jsx` → `TodoItem.jsx` |
| useState | `App.jsx`, `TodoInput.jsx` |
| Synthetic events | `TodoInput.jsx`, `TodoItem.jsx` |
| Lifting state up | `TodoInput` calls `onAddTodo` from parent |
| useEffect + localStorage | `App.jsx` |
| List rendering + keys | `TodoList.jsx` |

## Project structure

```
src/
├── App.jsx                 # Parent: state, localStorage, props
├── main.jsx
├── components/
│   ├── TodoApp.jsx
│   ├── TodoInput.jsx
│   ├── TodoList.jsx
│   ├── TodoItem.jsx
│   └── *.styled.js         # styled-components styles
└── utils/
    └── todoStorage.js      # localStorage helpers
```

## UI

- White background
- Rounded text input with an **Add** button beside it
- Todo list with checkboxes to mark items complete
- Todos persist across page refresh (via localStorage)

## Dependencies

- **react** / **react-dom** — UI library
- **styled-components** — component-scoped styling (`*.styled.js`)
- **vite** — fast dev server (dev dependency only)

No router, no global state library, no test runner — intentionally lightweight for workshops.
