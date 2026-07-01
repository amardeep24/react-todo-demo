import TodoInput from './TodoInput.jsx';
import TodoList from './TodoList.jsx';
import { useTodos } from '../context/TodoContext.jsx';
import { EmptyMessage } from './App.styled.js';

/**
 * TodoApp reads shared todo data from Context instead of props.
 *
 * Compare this file with the demo branch version to see how Context
 * removes prop drilling while keeping components focused on UI.
 */
function TodoApp() {
  const { todos } = useTodos();

  return (
    <>
      <TodoInput />
      <TodoList />

      {todos.length === 0 && (
        <EmptyMessage>No todos yet. Add your first one above.</EmptyMessage>
      )}
    </>
  );
}

export default TodoApp;
