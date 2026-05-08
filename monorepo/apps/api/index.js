require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const Task = require('./models/Task');
const { validateTask, formatDate, isOverdue } = require('@monorepo/utils');

function sendJSON(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      try { resolve(JSON.parse(body)); }
      catch { reject(new Error('Invalid JSON')); }
    });
  });
}

function formatTask(t) {
  return {
    id: t._id.toString(),
    title: t.title,
    completed: t.completed,
    priority: t.priority,
    category: t.category,
    dueDate: t.dueDate ? t.dueDate.toISOString().split('T')[0] : null,
    formattedDate: formatDate(t.createdAt),
    formattedDueDate: formatDate(t.dueDate),
    overdue: !t.completed && isOverdue(t.dueDate),
  };
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  const url = req.url;
  const method = req.method;
  const idMatch = url.match(/^\/tasks\/([a-f\d]{24})$/i);

  try {
    // GET /tasks
    if (method === 'GET' && url === '/tasks') {
      const allTasks = await Task.find().sort({ createdAt: -1 });
      return sendJSON(res, 200, { success: true, tasks: allTasks.map(formatTask) });
    }

    // POST /tasks
    if (method === 'POST' && url === '/tasks') {
      const body = await parseBody(req);
      const { valid, error } = validateTask(body);
      if (!valid) return sendJSON(res, 400, { success: false, error });

      const task = await Task.create({
        title: body.title.trim(),
        priority: body.priority || 'medium',
        dueDate: body.dueDate || null,
        category: body.category?.trim() || 'General',
      });
      return sendJSON(res, 201, { success: true, task: formatTask(task) });
    }

    // PATCH /tasks/:id — toggle completed
    if (method === 'PATCH' && idMatch) {
      const task = await Task.findById(idMatch[1]);
      if (!task) return sendJSON(res, 404, { success: false, error: 'Task not found' });
      task.completed = !task.completed;
      await task.save();
      return sendJSON(res, 200, { success: true, task: formatTask(task) });
    }

    // DELETE /tasks/:id
    if (method === 'DELETE' && idMatch) {
      await Task.findByIdAndDelete(idMatch[1]);
      return sendJSON(res, 200, { success: true, message: 'Task deleted' });
    }

    sendJSON(res, 404, { success: false, error: 'Route not found' });

  } catch (err) {
    console.error(err);
    sendJSON(res, 500, { success: false, error: 'Server error' });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');
    server.listen(process.env.PORT || 3001, () => {
      console.log(`API running at http://localhost:${process.env.PORT || 3001}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });