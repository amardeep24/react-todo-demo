import TodoItem from './TodoItem.jsx';
import { useTodos } from '../context/TodoContext.jsx';
import { TodoListContainer } from './TodoList.styled.js';

/**
 * TodoList reads todos directly from Context.
 * No props are needed because the provider sits above this component in the tree.
 */
function TodoList() {
  const { todos } = useTodos();

  return (
    <TodoListContainer>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </TodoListContainer>
  );
}

export default TodoList;
