import { useEffect, useState } from 'react';
import TodoApp from './components/TodoApp.jsx';
import {
  createTodo,
  getTodosFromStorage,
  saveTodosToStorage,
} from './utils/todoStorage.js';
import {
  AppCard,
  AppTitle,
  PageContainer,
} from './components/App.styled.js';

/**
 * App is the top-level parent component.
 *
 * Your goals in this exercise:
 * 1. Keep todos in state with useState
 * 2. Load saved todos when the app first opens (useEffect + localStorage)
 * 3. Save todos whenever the list changes (useEffect + localStorage)
 * 4. Pass todos and callback props down to TodoApp
 */
function App() {
  // Hint: this holds the todo list while the app is running.
  // Hint: use useState(() => getTodosFromStorage()) so saved todos load before the first render.
  const [todos, setTodos] = useState([]);

  // Hint: run whenever `todos` changes. Persist with saveTodosToStorage(todos).
  // Important: if you start with useState([]) and save in useEffect, you may overwrite
  // localStorage with an empty list on refresh. Prefer the lazy initializer above.
  useEffect(() => {
    // TODO: save the current todo list to localStorage
  }, [todos]);

  // Hint: trim the text, ignore empty strings, create a todo with createTodo().
  function handleAddTodo(todoText) {
    // TODO: add a new todo to state
  }

  // Hint: find the matching todo by id and flip its completed boolean.
  function handleToggleTodo(todoId) {
    // TODO: toggle one todo's completed state
  }

  return (
    <PageContainer>
      <AppCard>
        <AppTitle>My Todos</AppTitle>

        {/* Hint: pass todos, onAddTodo, and onToggleTodo as props. */}
        <TodoApp
          todos={todos}
          onAddTodo={handleAddTodo}
          onToggleTodo={handleToggleTodo}
        />
      </AppCard>
    </PageContainer>
  );
}

export default App;
