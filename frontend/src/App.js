import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import TaskList from './components/TaskList';
import Dashboard from './components/Dashboard';

function App() {
  const [tasks, setTasks] = useState([]);
  const [streak, setStreak] = useState(0);
  const [quote, setQuote] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:4000/api/tasks');
    setTasks(res.data);
  };

  const fetchStreak = async () => {
    const res = await axios.get('http://localhost:4000/api/tasks/streak');
    setStreak(res.data.streak);
  };

  useEffect(() => {
    fetchTasks();
    fetchStreak();
    fetchQuote();
  }, []);

  const fetchQuote = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/tasks/quote');
      setQuote(res.data.quote);
    } catch (err) {
      console.error('quote fetch failed', err);
    }
  };

  const addTask = async (title, category, dueDate, priority) => {
    const res = await axios.post('http://localhost:4000/api/tasks', { title, category, dueDate, priority });
    setTasks(prev => [...prev, res.data]);
  };

  const completeTask = async id => {
    const res = await axios.patch(`http://localhost:4000/api/tasks/${id}/complete`);
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: true } : t)));
    setStreak(res.data.streak);
  };

  const deleteTask = async id => {
    await axios.delete(`http://localhost:4000/api/tasks/${id}`);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const editTask = async (id, updates) => {
    const res = await axios.put(`http://localhost:4000/api/tasks/${id}`, updates);
    setTasks(prev => prev.map(t => (t.id === id ? res.data : t)));
  };

  return (
    <div className={`container${darkMode ? ' dark' : ''}`}>
      <motion.h1
        className="title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Student Productivity To-Do List
      </motion.h1>
      <button
        className="dark-toggle"
        onClick={() => {
          setDarkMode(!darkMode);
          document.body.classList.toggle('dark', !darkMode);
        }}
      >
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
      <Dashboard streak={streak} tasks={tasks} quote={quote} refreshQuote={fetchQuote} />
      <TaskList
        tasks={tasks}
        addTask={addTask}
        completeTask={completeTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}

export default App;