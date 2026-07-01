# React Todo Demo — Advanced Branch (Part 2)

This branch builds on the completed todo app and introduces more advanced React patterns.

## Quick start

```bash
npm install
npm run dev
```

## Concepts covered

| Concept | File |
|---------|------|
| **Context** | `src/context/TodoContext.jsx` |
| **Custom hook** | `useTodos()` in `TodoContext.jsx` |
| **useCallback** | `addTodo` and `toggleTodo` in `TodoContext.jsx` |
| **useRef** | Focus input after adding in `TodoInput.jsx` |
| **Keyboard events** | Press **Enter** to add a todo in `TodoInput.jsx` |

## How Context changes the design

On the **demo** branch, `App` owns state and passes props through `TodoApp` → `TodoList` → `TodoItem`.

On this branch, `TodoProvider` owns the shared state. Any component can call `useTodos()` instead of receiving long prop chains.

## Suggested learning path

1. Start on `exercise` and finish the core features
2. Compare your solution with `demo`
3. Switch to `advanced` and read how Context replaces prop drilling
4. Try refactoring one component back to props to reinforce the difference

## Branches

- `demo` — complete reference implementation (props + state + useEffect)
- `exercise` — starter files with TODO hints
- `advanced` — Context, useRef, useCallback, and Enter key support
