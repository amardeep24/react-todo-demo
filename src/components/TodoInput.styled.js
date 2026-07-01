import styled from 'styled-components';

export const InputRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const TodoTextInput = styled.input`
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 24px;
  font-size: 16px;
  outline: none;

  &:focus {
    border-color: #2563eb;
  }
`;

export const AddButton = styled.button`
  padding: 12px 20px;
  border: none;
  border-radius: 24px;
  background-color: #2563eb;
  color: #ffffff;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background-color: #1d4ed8;
  }

  &:disabled {
    background-color: #93c5fd;
    cursor: not-allowed;
  }
`;
