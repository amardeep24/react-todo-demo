// Key used to read and write todos in the browser's localStorage.
const STORAGE_KEY = 'react-todo-demo-todos';

/**
 * Reads saved todos from localStorage.
 * Returns an empty array when nothing is saved yet or the data is invalid.
 */
export function getTodosFromStorage() {
  try {
    const savedTodosJson = localStorage.getItem(STORAGE_KEY);

    if (!savedTodosJson) {
      return [];
    }

    const parsedTodos = JSON.parse(savedTodosJson);

    if (!Array.isArray(parsedTodos)) {
      return [];
    }

    return parsedTodos;
  } catch (error) {
    // If parsing fails, start fresh instead of crashing the app.
    console.warn('Could not read todos from localStorage.', error);
    return [];
  }
}

/**
 * Saves the current todo list to localStorage so it survives a page refresh.
 */
export function saveTodosToStorage(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

/**
 * Creates a new todo object with a unique id.
 * Keeping this in one place makes the shape of a todo easy to find.
 */
export function createTodo(text) {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
  };
}
