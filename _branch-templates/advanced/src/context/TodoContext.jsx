import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  createTodo,
  getTodosFromStorage,
  saveTodosToStorage,
} from '../utils/todoStorage.js';

/**
 * Context lets us share todo data without passing props through every level.
 *
 * Advanced React concepts demonstrated here:
 * - createContext: creates a shared value container
 * - useContext: reads that shared value from any child component
 * - useCallback: keeps stable function references between renders
 * - useEffect: loads and saves todos from localStorage
 */
const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  // Same lazy-init pattern as App on the demo branch: load before first render
  // so the save effect never wipes localStorage with an empty array.
  const [todos, setTodos] = useState(() => getTodosFromStorage());

  // Persist todos whenever the shared list changes.
  useEffect(() => {
    saveTodosToStorage(todos);
  }, [todos]);

  /**
   * useCallback memoizes this function so children that depend on it
   * do not re-render unnecessarily when unrelated state changes.
   */
  const addTodo = useCallback((todoText) => {
    const trimmedText = todoText.trim();

    if (!trimmedText) {
      return;
    }

    const newTodo = createTodo(trimmedText);
    setTodos((previousTodos) => [...previousTodos, newTodo]);
  }, []);

  const toggleTodo = useCallback((todoId) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === todoId
          ? { ...todo, completed: !todo.completed }
          : todo,
      ),
    );
  }, []);

  const contextValue = {
    todos,
    addTodo,
    toggleTodo,
  };

  return (
    <TodoContext.Provider value={contextValue}>{children}</TodoContext.Provider>
  );
}

/**
 * Custom hooks are a clean way to read context with helpful error messages.
 */
export function useTodos() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error('useTodos must be used inside TodoProvider');
  }

  return context;
}
