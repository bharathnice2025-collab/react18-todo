import React from 'react';

const MESSAGES = {
  all: { heading: 'No tasks yet', body: 'Add your first task above.' },
  active: { heading: 'All done!', body: 'Every task is completed.' },
  completed: { heading: 'Nothing completed yet', body: 'Check off tasks to see them here.' }
};

export default function EmptyState({ filter }) {
  const { heading, body } = MESSAGES[filter];
  return (
    <li className="empty-state" role="listitem">
      <p className="empty-heading">{heading}</p>
      <p className="empty-body">{body}</p>
    </li>
  );
}