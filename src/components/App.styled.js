import styled from 'styled-components';

// Styled-components let us write CSS next to our layout decisions.
// This file keeps visual styles separate from component logic.

export const PageContainer = styled.main`
  min-height: 100vh;
  background-color: #ffffff;
  display: flex;
  justify-content: center;
  padding: 48px 16px;
  font-family: Arial, Helvetica, sans-serif;
  color: #1f2933;
`;

export const AppCard = styled.section`
  width: 100%;
  max-width: 480px;
`;

export const AppTitle = styled.h1`
  margin: 0 0 24px;
  font-size: 28px;
  font-weight: 600;
`;

export const EmptyMessage = styled.p`
  margin: 16px 0 0;
  color: #6b7280;
  font-size: 14px;
`;
