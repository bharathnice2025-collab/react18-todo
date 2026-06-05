import React, { useState, useMemo } from 'react';

const TodoItem = React.memo(function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(todo.text);

  const handleEditSubmit = (e) => {
    e?.preventDefault();
    if (editVal.trim()) onEdit(todo.id, editVal.trim());
    setEditing(false);
  };

  const timeAgo = useMemo(() => {
    const m = Math.floor((Date.now() - todo.createdAt) / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  }, [todo.createdAt]);

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <button
        className={`todo-checkbox${todo.completed ? ' checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed ? '✓' : ''}
      </button>
      <div className="todo-content">
        {editing ? (
          <form onSubmit={handleEditSubmit}>
            <input
              className="todo-input"
              value={editVal}
              onChange={(e) => setEditVal(e.target.value)}
              onBlur={handleEditSubmit}
              onKeyDown={(e) => e.key === 'Escape' && setEditing(false)}
              autoFocus
            />
          </form>
        ) : (
          <span className="todo-text">{todo.text}</span>
        )}
        <div className="todo-meta">
          <span className={`priority-badge priority-${todo.priority}`}>{todo.priority}</span>
          <span className="todo-time">{timeAgo}</span>
        </div>
      </div>
      <div className="todo-actions">
        <button onClick={() => { setEditing(true); setEditVal(todo.text); }} aria-label="Edit">✏️</button>
        <button onClick={() => onDelete(todo.id)} aria-label="Delete">🗑️</button>
      </div>
    </li>
  );
});

export default TodoItem;