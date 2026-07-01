import { useState } from 'react';
import { AddButton, InputRow, TodoTextInput } from './TodoInput.styled.js';

/**
 * TodoInput should manage the text currently being typed.
 *
 * Your goals in this exercise:
 * 1. Store the input text in local state with useState
 * 2. Update that state inside an onChange synthetic event handler
 * 3. Call onAddTodo when the Add button is clicked
 * 4. Clear the input after a todo is added
 */
function TodoInput({ onAddTodo }) {
  // Hint: start with an empty string.
  const [inputText, setInputText] = useState('');

  // Hint: React passes a synthetic event. Use event.target.value.
  function handleInputChange(event) {
    // TODO: update inputText state when the user types
  }

  // Hint: call onAddTodo(inputText), then reset the input to ''.
  function handleAddClick() {
    // TODO: send the current text to the parent and clear the input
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
