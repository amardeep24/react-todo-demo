import TodoInput from './TodoInput.jsx';
import TodoList from './TodoList.jsx';
import { EmptyMessage } from './App.styled.js';

/**
 * TodoApp connects the input area and the todo list.
 *
 * Hint: you should already receive todos, onAddTodo, and onToggleTodo as props
 * from App.jsx. Pass them down to the child components below.
 */
function TodoApp({ todos, onAddTodo, onToggleTodo }) {
  return (
    <>
      {/* Hint: pass onAddTodo to TodoInput. */}
      <TodoInput onAddTodo={onAddTodo} />

      {/* Hint: pass todos and onToggleTodo to TodoList. */}
      <TodoList todos={todos} onToggleTodo={onToggleTodo} />

      {todos.length === 0 && (
        <EmptyMessage>No todos yet. Add your first one above.</EmptyMessage>
      )}
    </>
  );
}

export default TodoApp;
