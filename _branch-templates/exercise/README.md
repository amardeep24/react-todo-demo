# React Todo Demo — Exercise Branch

Practice the core React building blocks by completing the `TODO` comments in the source files.

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## What to build

Work through these files in order:

1. **`src/components/TodoInput.jsx`**
   - Local `useState` for the text field
   - `onChange` synthetic event handler
   - Add button handler that calls `onAddTodo`

2. **`src/App.jsx`**
   - `useState` for the todo list
   - `useEffect` to load from `localStorage` on mount
   - `useEffect` to save whenever `todos` changes
   - `handleAddTodo` and `handleToggleTodo`

3. **`src/components/TodoList.jsx`**
   - Render the list with `map()` and stable `key` props

4. **`src/components/TodoItem.jsx`**
   - Checkbox handler that calls `onToggleTodo(todo.id)`

## How to check your work

- Typing updates the input
- Clicking **Add** appends a todo below the input
- Checking a box marks the todo complete
- Refreshing the page keeps your todos (after you implement localStorage)

## Need the full solution?

```bash
git checkout demo
```

## Ready for part 2?

When you are comfortable with props and state, switch to the advanced branch:

```bash
git checkout advanced
```

That branch covers **Context**, **useRef**, **useCallback**, and the **Enter key** to add todos.
