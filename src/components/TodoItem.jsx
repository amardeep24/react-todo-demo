import {
  TodoCheckbox,
  TodoLabel,
  TodoListItem,
  TodoText,
} from './TodoItem.styled.js';

/**
 * TodoItem renders a single todo row with a checkbox.
 *
 * React concepts demonstrated here:
 * - props: receives one todo object and a callback from parent components
 * - JSX expressions: todo.text and todo.completed drive what appears on screen
 * - synthetic events: checkbox changes call back to the parent with the todo id
 */
function TodoItem({ todo, onToggleTodo }) {
  function handleToggleChange() {
    onToggleTodo(todo.id);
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
