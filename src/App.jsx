import React from 'react';
import { useTodos } from './hooks/useTodos';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import FilterTabs from './components/FilterTabs';
import EmptyState from './components/EmptyState';

export default function App() {
  const {
    filteredTodos, stats, filter, isPending,
    addTodo, toggleTodo, deleteTodo, editTodo,
    clearCompleted, changeFilter
  } = useTodos();

  return (
    <main className="app-wrapper">
      <div className="app-card">
        <header className="app-header">
          <h1 className="app-title">My Tasks</h1>
          <span className="react-badge">React 18</span>
        </header>

        <div className="stats-bar" role="status" aria-live="polite">
          <span>{stats.total} total</span>
          <span>{stats.active} active</span>
          <span>{stats.completed} done</span>
        </div>

        <TodoInput onAdd={addTodo} />
        <FilterTabs filter={filter} onChange={changeFilter} />

        <ul
          className="todo-list"
          role="list"
          aria-busy={isPending}
          style={{ opacity: isPending ? 0.6 : 1, transition: 'opacity 150ms' }}
        >
          {filteredTodos.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </ul>

        {stats.completed > 0 && (
          <footer className="app-footer">
            <span>{stats.completed} completed</span>
            <button onClick={clearCompleted} className="clear-btn">
              Clear completed
            </button>
          </footer>
        )}
      </div>
    </main>
  );
}