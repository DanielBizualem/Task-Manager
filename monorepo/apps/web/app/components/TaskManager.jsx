'use client';
import { useState, useEffect } from 'react';
import { Button, Card, Badge } from '@monorepo/ui';

const API = 'http://localhost:3001';

const PRIORITY_STYLES = {
  high:   'danger',
  medium: 'warning',
  low:    'info',
};

const CATEGORIES = ['General', 'Work', 'Personal', 'Shopping', 'Health'];

export default function TaskManager() {
  const [tasks, setTasks]       = useState([]);
  const [title, setTitle]       = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate]   = useState('');
  const [category, setCategory] = useState('General');
  const [filter, setFilter]     = useState('all');
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  //fetching tasks from API
  async function fetchTasks() {
    try {
      const res  = await fetch(`${API}/tasks`);
      const data = await res.json();
      if (data.success) setTasks(data.tasks);
    } catch {
      setError('Could not connect to API. Is it running?');
    } finally {
      setLoading(false);
    }
  }

  // adding tasks
  async function addTask(e) {
    e.preventDefault();
    setError('');
    if (!title.trim()) return setError('Task title is required');

    const res  = await fetch(`${API}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, priority, dueDate, category }),
    });
    const data = await res.json();
    if (data.success) {
      setTasks(prev => [data.task, ...prev]);
      setTitle(''); setDueDate('');
      setPriority('medium'); setCategory('General');
    } else {
      setError(data.error);
    }
  }

  async function toggleTask(id) {
    const res  = await fetch(`${API}/tasks/${id}`, { method: 'PATCH' });
    const data = await res.json();
    if (data.success) {
      setTasks(prev => prev.map(t => t.id === id ? data.task : t));
    }
  }

  //deleting tasks

  async function deleteTask(id) {
    const res  = await fetch(`${API}/tasks/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) setTasks(prev => prev.filter(t => t.id !== id));
  }

  useEffect(() => { fetchTasks(); }, []);

  //filtering tasks
  const filtered = tasks.filter(t => {
    if (filter === 'active')    return !t.completed;
    if (filter === 'completed') return t.completed;
    if (filter === 'overdue')   return t.overdue;
    return true;
  });

  const completed = tasks.filter(t => t.completed).length;
  const overdue   = tasks.filter(t => t.overdue).length;

  return (
    <main className="max-w-2xl mx-auto mt-12 px-4 pb-16">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Task Manager</h1>
        <div className="flex gap-3 mt-2">
          <span className="text-sm text-gray-500">{completed}/{tasks.length} completed</span>
          {overdue > 0 && (
            <span className="text-sm text-red-500 font-medium">{overdue} overdue</span>
          )}
        </div>
      </div>

      {/* Add task form */}
      <Card title="Add a task">
        <form onSubmit={addTask} className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter task title..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          />
          <div className="grid grid-cols-3 gap-2">
            {/* Priority */}
            <select
              value={priority}
              onChange={e => setPriority(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            >
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>

            {/* Category */}
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {/* Due date */}
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          {error && <p className="text-red-500 text-xs">{error}</p>}
          <Button label="Add Task" type="submit" />
        </form>
      </Card>

      {/* Filter tabs */}
      <div className="flex gap-2 mt-6 mb-3">
        {['all', 'active', 'completed', 'overdue'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors ${
              filter === f
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="space-y-2">
        {loading && (
          <p className="text-center text-gray-400 text-sm py-8">Loading tasks...</p>
        )}
        {!loading && filtered.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-8">No tasks here!</p>
        )}
        {filtered.map(task => (
          <div
            key={task.id}
            className={`flex items-center justify-between bg-white border rounded-xl px-4 py-3 ${
              task.overdue ? 'border-red-200 bg-red-50' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-4 h-4 accent-blue-500 cursor-pointer"
              />
              <div>
                <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                  {task.title}
                </p>
                <div className="flex gap-2 mt-1 flex-wrap">
                  <span className="text-xs text-gray-400">{task.formattedDate}</span>
                  {task.formattedDueDate && (
                    <span className={`text-xs ${task.overdue ? 'text-red-500 font-medium' : 'text-gray-400'}`}>
                      Due: {task.formattedDueDate} {task.overdue && '⚠ Overdue'}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap justify-end">
              <Badge label={task.category} variant="default" />
              <Badge label={task.priority} variant={PRIORITY_STYLES[task.priority]} />
              <Button label="Delete" variant="danger" onClick={() => deleteTask(task.id)} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}