const express = require('express');
const { createClient } = require('redis');

const router = express.Router();

// redis client
const redisClient = createClient();
redisClient.connect().catch(console.error);

// helper to generate id
const { v4: uuidv4 } = require('uuid');

// GET all tasks
router.get('/', async (req, res) => {
  try {
    const ids = await redisClient.lRange('tasks', 0, -1);
    const tasks = [];
    for (const id of ids) {
      const data = await redisClient.get(`task:${id}`);
      if (data) {
        const task = JSON.parse(data);
        // ensure older tasks have defaults
        task.priority = task.priority || 'Medium';
        task.dueDate = task.dueDate || null;
        tasks.push(task);
      }
    }
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// POST create task
router.post('/', async (req, res) => {
  const { title, category, dueDate, priority } = req.body;
  if (!title || !category) {
    return res.status(400).json({ error: 'title and category required' });
  }
  const id = uuidv4();
  const task = {
    id,
    title,
    category,
    completed: false,
    createdAt: Date.now(),
    dueDate: dueDate || null,
    priority: priority || 'Medium'
  };
  try {
    await redisClient.set(`task:${id}`, JSON.stringify(task));
    await redisClient.rPush('tasks', id);
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// PUT update task
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, category, completed, dueDate, priority } = req.body;
  try {
    const data = await redisClient.get(`task:${id}`);
    if (!data) return res.status(404).json({ error: 'Task not found' });
    const task = JSON.parse(data);
    if (title !== undefined) task.title = title;
    if (category !== undefined) task.category = category;
    if (completed !== undefined) task.completed = completed;
    if (dueDate !== undefined) task.dueDate = dueDate;
    if (priority !== undefined) task.priority = priority;
    await redisClient.set(`task:${id}`, JSON.stringify(task));
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// DELETE task
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await redisClient.del(`task:${id}`);
    await redisClient.lRem('tasks', 0, id);
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

// GET motivational quote (static list)
router.get('/quote', (req, res) => {
  const quotes = [
    "Believe you can and you're halfway there.",
    "Don't watch the clock; do what it does. Keep going.",
    "Success is the sum of small efforts repeated daily.",
    "Stay positive, work hard, make it happen."
  ];
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: q });
});

// PATCH complete task and manage streak
router.patch('/:id/complete', async (req, res) => {
  const { id } = req.params;
  try {
    const data = await redisClient.get(`task:${id}`);
    if (!data) return res.status(404).json({ error: 'Task not found' });

    const task = JSON.parse(data);
    task.completed = true;
    task.completedAt = Date.now();
    await redisClient.set(`task:${id}`, JSON.stringify(task));

    // daily streak logic
    const now = new Date();
    const todayStr = now.toISOString().slice(0,10);
    const lastStr = await redisClient.get('streakDate');
    let streak = parseInt(await redisClient.get('streak')) || 0;
    if (lastStr === todayStr) {
      // same day, keep streak
    } else {
      // different day
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      const yStr = yesterday.toISOString().slice(0,10);
      if (lastStr === yStr) {
        // continued streak
        streak = streak + 1;
      } else {
        // broken streak
        streak = 1;
      }
      await redisClient.set('streak', streak.toString());
      await redisClient.set('streakDate', todayStr);
    }
    res.json({ task, streak });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to complete task' });
  }
});

// GET streak
router.get('/streak', async (req, res) => {
  try {
    const streak = await redisClient.get('streak');
    res.json({ streak: parseInt(streak) || 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch streak' });
  }
});

module.exports = router;
