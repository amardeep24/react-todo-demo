import TodoApp from './components/TodoApp.jsx';
import { TodoProvider } from './context/TodoContext.jsx';
import {
  AppCard,
  AppTitle,
  PageContainer,
} from './components/App.styled.js';

/**
 * App is now a thin layout wrapper.
 *
 * Instead of passing props through multiple levels, TodoProvider shares
 * todo state and actions with any component that calls useTodos().
 */
function App() {
  return (
    <PageContainer>
      <AppCard>
        <AppTitle>My Todos</AppTitle>

        <TodoProvider>
          <TodoApp />
        </TodoProvider>
      </AppCard>
    </PageContainer>
  );
}

export default App;
