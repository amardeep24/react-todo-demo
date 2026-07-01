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
 * React concepts demonstrated here:
 * - useState lazy initializer: reads localStorage once before the first render
 * - useEffect: saves todos whenever the list changes
 * - props: passes data and callback functions down to child components
 *
 * Why keep todos in App instead of a deeper child?
 * When the page refreshes, in-memory state is lost. By loading saved todos here
 * and passing them as props, we can re-create the UI after a refresh.
 */
function App() {
  // Lazy initializer: getTodosFromStorage() runs once when state is created.
  // We read saved todos here instead of in useEffect so we never start with []
  // and accidentally overwrite localStorage with an empty list on the first save.
  const [todos, setTodos] = useState(() => getTodosFromStorage());

  // Whenever todos change, persist them so a refresh does not lose progress.
  useEffect(() => {
    saveTodosToStorage(todos);
  }, [todos]);

  /**
   * Adds a new todo to state.
   * We trim whitespace so accidental spaces do not create empty todos.
   */
  function handleAddTodo(todoText) {
    const trimmedText = todoText.trim();

    if (!trimmedText) {
      return;
    }

    const newTodo = createTodo(trimmedText);

    // Functional update form is safe when the next state depends on previous state.
    setTodos((previousTodos) => [...previousTodos, newTodo]);
  }

  /**
   * Flips the completed flag for one todo.
   * map() returns a new array, which is important for React state updates.
   */
  function handleToggleTodo(todoId) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === todoId
          ? { ...todo, completed: !todo.completed }
          : todo,
      ),
    );
  }

  return (
    <PageContainer>
      <AppCard>
        <AppTitle>My Todos</AppTitle>

        {/*
          TodoApp receives everything it needs through props.
          Data flows down. Events flow up through callback props.
        */}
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
