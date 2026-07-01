import { useState } from 'react';
import { AddButton, InputRow, TodoTextInput } from './TodoInput.styled.js';

/**
 * TodoInput manages only the text currently being typed.
 *
 * React concepts demonstrated here:
 * - useState: local state for the input value
 * - controlled component: input value always comes from React state
 * - synthetic events: React wraps browser events in a cross-browser Event object
 *
 * The todo list itself lives in App. When the user clicks Add, we send the text
 * upward through the onAddTodo callback. That pattern is called "lifting state up".
 */
function TodoInput({ onAddTodo }) {
  // Local state for the text box. This is separate from the todo list on purpose.
  const [inputText, setInputText] = useState('');

  /**
   * onChange is a synthetic event handler.
   * React passes an event object whose target.value contains the latest text.
   */
  function handleInputChange(event) {
    setInputText(event.target.value);
  }

  /**
   * Clicking Add sends the current text to the parent and clears the input.
   */
  function handleAddClick() {
    onAddTodo(inputText);
    setInputText('');
  }

  const isAddDisabled = inputText.trim().length === 0;

  return (
    <InputRow>
      <TodoTextInput
        type="text"
        placeholder="What do you need to do?"
        value={inputText}
        onChange={handleInputChange}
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
