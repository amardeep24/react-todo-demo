import TodoInput from './TodoInput.jsx';
import TodoList from './TodoList.jsx';
import { EmptyMessage } from './App.styled.js';

/**
 * TodoApp sits between the parent (App) and the smaller UI pieces.
 *
 * React concepts demonstrated here:
 * - JSX: composing child components together
 * - props: receiving todos and event handlers from the parent
 *
 * This component does not own the todo list state on purpose.
 * That keeps the example focused on props passing and lifting state up.
 */
function TodoApp({ todos, onAddTodo, onToggleTodo }) {
  return (
    <>
      {/* Input handles typing and calls onAddTodo when the user clicks Add. */}
      <TodoInput onAddTodo={onAddTodo} />

      {/* List renders every todo passed down from App. */}
      <TodoList todos={todos} onToggleTodo={onToggleTodo} />

      {todos.length === 0 && (
        <EmptyMessage>No todos yet. Add your first one above.</EmptyMessage>
      )}
    </>
  );
}

export default TodoApp;
