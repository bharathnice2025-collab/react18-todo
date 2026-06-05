import React, { useState, useId } from 'react';

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const inputId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="input-area">
      <label htmlFor={inputId} className="sr-only">New task</label>
      <div className="input-row">
        <input
          id={inputId}
          className="todo-input"
          type="text"
          placeholder="Add a new task…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
        />
        <select
          className="priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Priority"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button type="submit" className="add-btn" disabled={!text.trim()}>
          + Add
        </button>
      </div>
    </form>
  );
}