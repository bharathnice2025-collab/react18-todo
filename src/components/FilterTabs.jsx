import React from 'react';

const FILTERS = ['all', 'active', 'completed'];

export default function FilterTabs({ filter, onChange }) {
  return (
    <nav className="filter-tabs" aria-label="Filter tasks">
      {FILTERS.map((value) => (
        <button
          key={value}
          className={`filter-tab${filter === value ? ' active' : ''}`}
          onClick={() => onChange(value)}
          aria-pressed={filter === value}
        >
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </button>
      ))}
    </nav>
  );
}