import { useRef, useState } from 'react';
import { useTodos } from '../context/TodoContext.jsx';
import { AddButton, InputRow, TodoTextInput } from './TodoInput.styled.js';

/**
 * TodoInput demonstrates two advanced patterns:
 *
 * - useRef: keeps a direct reference to the DOM input so we can focus it
 * - keyboard events: pressing Enter adds a todo, similar to clicking Add
 *
 * It still uses local useState for the draft text being typed.
 */
function TodoInput() {
  const { addTodo } = useTodos();
  const [inputText, setInputText] = useState('');

  // useRef stores a value that persists across renders without causing re-renders.
  const inputElementRef = useRef(null);

  function handleInputChange(event) {
    setInputText(event.target.value);
  }

  function submitTodo() {
    addTodo(inputText);
    setInputText('');

    // Focus the input again so the user can keep typing the next todo quickly.
    inputElementRef.current?.focus();
  }

  function handleAddClick() {
    submitTodo();
  }

  /**
   * onKeyDown lets us respond to keyboard input.
   * event.key === 'Enter' is a common pattern for text-field forms.
   */
  function handleInputKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      submitTodo();
    }
  }

  const isAddDisabled = inputText.trim().length === 0;

  return (
    <InputRow>
      <TodoTextInput
        ref={inputElementRef}
        type="text"
        placeholder="What do you need to do?"
        value={inputText}
        onChange={handleInputChange}
        onKeyDown={handleInputKeyDown}
        aria-label="New todo text"
      />

      <AddButton
        type="button"
        onClick={handleAddClick}
        disabled={isAddDisabled}
      >
        Add
      </AddButton>
    </InputRow>
  );
}

export default TodoInput;
