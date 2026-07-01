import {
  TodoCheckbox,
  TodoLabel,
  TodoListItem,
  TodoText,
} from './TodoItem.styled.js';

/**
 * TodoItem shows one todo with a checkbox.
 *
 * Hint: when the checkbox changes, call onToggleTodo(todo.id).
 */
function TodoItem({ todo, onToggleTodo }) {
  function handleToggleChange() {
    // TODO: tell the parent which todo was toggled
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
