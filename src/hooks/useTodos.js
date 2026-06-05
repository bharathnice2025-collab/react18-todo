import { useState, useCallback, useMemo, useTransition } from 'react';

const SEED = [
  { id: 1, text: 'Explore React 18 concurrent features', completed: false, priority: 'high', createdAt: Date.now() - 3600000 },
  { id: 2, text: 'Review useTransition and useDeferredValue', completed: false, priority: 'high', createdAt: Date.now() - 1800000 },
  { id: 3, text: 'Write tests with React Testing Library', completed: true, priority: 'medium', createdAt: Date.now() - 900000 },
  { id: 4, text: 'Read about React Server Components', completed: false, priority: 'low', createdAt: Date.now() - 600000 }
];

export function useTodos() {
  const [todos, setTodos] = useState(SEED);
  const [filter, setFilter] = useState('all');
  const [isPending, startTransition] = useTransition();

  const addTodo = useCallback((text, priority) => {
    const newTodo = { id: Date.now(), text: text.trim(), completed: false, priority, createdAt: Date.now() };
    startTransition(() => setTodos(prev => [newTodo, ...prev]));
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const editTodo = useCallback((id, newText) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed));
  }, []);

  const changeFilter = useCallback((value) => {
    startTransition(() => setFilter(value));
  }, []);

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  }, [todos, filter]);

  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  }), [todos]);

  return { filteredTodos, stats, filter, isPending, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, changeFilter };
}