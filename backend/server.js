const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Student Productivity To-Do List API');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
