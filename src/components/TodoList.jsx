import TodoItem from './TodoItem.jsx';
import { TodoListContainer } from './TodoList.styled.js';

/**
 * TodoList receives an array through props and renders one TodoItem per todo.
 *
 * React concepts demonstrated here:
 * - props: todos and onToggleTodo are passed down from App through TodoApp
 * - list rendering: map() turns data into JSX
 * - keys: each list item needs a stable unique key so React can track changes
 */
function TodoList({ todos, onToggleTodo }) {
  return (
    <TodoListContainer>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
        />
      ))}
    </TodoListContainer>
  );
}

export default TodoList;
