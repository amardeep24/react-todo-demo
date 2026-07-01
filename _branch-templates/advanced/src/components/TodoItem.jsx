import { useTodos } from '../context/TodoContext.jsx';
import {
  TodoCheckbox,
  TodoLabel,
  TodoListItem,
  TodoText,
} from './TodoItem.styled.js';

/**
 * TodoItem reads the toggleTodo action from Context.
 * The todo itself is still passed as a prop because it represents one row of data.
 */
function TodoItem({ todo }) {
  const { toggleTodo } = useTodos();

  function handleToggleChange() {
    toggleTodo(todo.id);
  }

  return (
    <TodoListItem>
      <TodoLabel htmlFor={`todo-${todo.id}`}>
        <TodoCheckbox
          id={`todo-${todo.id}`}
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggleChange}
        />

        <TodoText $isCompleted={todo.completed}>{todo.text}</TodoText>
      </TodoLabel>
    </TodoListItem>
  );
}

export default TodoItem;
