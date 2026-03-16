import React, { useState } from 'react';
import TaskItem from './TaskItem';

const categories = ['Study', 'Assignment', 'Personal'];

export default function TaskList({ tasks, addTask, completeTask, deleteTask, editTask }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const priorities = ['Low', 'Medium', 'High'];

  const handleSubmit = e => {
    e.preventDefault();
    if (title.trim()) {
      addTask(title, category, dueDate || null, priority);
      setTitle('');
      setDueDate('');
      setPriority('Medium');
    }
  };

  return (
    <div className="task-list glass">
      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="New task..."
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(c => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          {priorities.map(p => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <button type="submit">Add</button>
      </form>
      <div className="tasks">
        {tasks.map(t => (
          <TaskItem
            key={t.id}
            task={t}
            completeTask={completeTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))}
      </div>
    </div>
  );
}
