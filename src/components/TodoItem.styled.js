import styled from 'styled-components';

export const TodoListItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #e5e7eb;
`;

export const TodoCheckbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

export const TodoLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  cursor: pointer;
`;

export const TodoText = styled.span`
  font-size: 16px;
  color: ${(props) => (props.$isCompleted ? '#9ca3af' : '#1f2933')};
  text-decoration: ${(props) => (props.$isCompleted ? 'line-through' : 'none')};
`;
