import TodoItem from './TodoItem.jsx';
import { TodoListContainer } from './TodoList.styled.js';

/**
 * TodoList renders one TodoItem for each todo in the array.
 *
 * Hint: use todos.map(...) and give each TodoItem a unique key={todo.id}.
 */
function TodoList({ todos, onToggleTodo }) {
  return (
    <TodoListContainer>
      {/* TODO: map over todos and render a TodoItem for each one */}
    </TodoListContainer>
  );
}

export default TodoList;
