import React from 'react';
import { motion } from 'framer-motion';

export default function TaskItem({ task, completeTask, deleteTask, editTask }) {
  const [editing, setEditing] = React.useState(false);
  const [title, setTitle] = React.useState(task.title);
  const [category, setCategory] = React.useState(task.category);
  const [dueDate, setDueDate] = React.useState(task.dueDate || '');
  const [priority, setPriority] = React.useState(task.priority || 'Medium');
  const categories = ['Study', 'Assignment', 'Personal'];
  const priorities = ['Low', 'Medium', 'High'];

  const save = () => {
    editTask(task.id, { title, category, dueDate, priority });
    setEditing(false);
  };

  return (
    <motion.div
      className={`task-item ${task.completed ? 'completed' : ''}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {editing ? (
        <>
          <input value={title} onChange={e => setTitle(e.target.value)} />
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            {priorities.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <button onClick={save}>💾</button>
          <button onClick={() => setEditing(false)}>✖</button>
        </>
      ) : (
        <>
          <span className="title">{task.title}</span>
          <span className="category">{task.category}</span>
          {task.dueDate && <span className="due">Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
          <span className={`priority ${((task.priority||'Medium').toLowerCase())}`}>{task.priority || 'Medium'}</span>
          {!task.completed && (
            <button onClick={() => completeTask(task.id)}>✓</button>
          )}
          <button onClick={() => setEditing(true)}>✏️</button>
          <button onClick={() => deleteTask(task.id)}>🗑️</button>
        </>
      )}
    </motion.div>
  );
}
