const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get('/api/roles', function(req, res) {
  const roles = db.prepare('SELECT * FROM roles').all();
  res.json(roles);
});

app.get('/api/roadmap/:roleId', function(req, res) {
  const roadmap = db.prepare(
    'SELECT * FROM roadmaps WHERE role_id = ? ORDER BY step_number'
  ).all(req.params.roleId);
  res.json(roadmap);
});

app.post('/api/register', function(req, res) {
  const { name, email, password } = req.body;
  try {
    const insert = db.prepare(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)'
    );
    insert.run(name, email, password);
    res.json({ message: '✅ Registered successfully!' });
  } catch(err) {
    res.status(400).json({ message: '❌ Email already exists!' });
  }
});

app.post('/api/login', function(req, res) {
  const { email, password } = req.body;
  const user = db.prepare(
    'SELECT * FROM users WHERE email = ? AND password = ?'
  ).get(email, password);
  if(user) {
    res.json({ message: '✅ Login successful!', user: { id: user.id, name: user.name, email: user.email }});
  } else {
    res.status(401).json({ message: '❌ Invalid email or password!' });
  }
});

app.post('/api/progress', function(req, res) {
  const { user_id, role_id, step_number, completed } = req.body;
  const existing = db.prepare(
    'SELECT * FROM progress WHERE user_id = ? AND role_id = ? AND step_number = ?'
  ).get(user_id, role_id, step_number);
  if(existing) {
    db.prepare(
      'UPDATE progress SET completed = ? WHERE user_id = ? AND role_id = ? AND step_number = ?'
    ).run(completed, user_id, role_id, step_number);
  } else {
    db.prepare(
      'INSERT INTO progress (user_id, role_id, step_number, completed) VALUES (?, ?, ?, ?)'
    ).run(user_id, role_id, step_number, completed);
  }
  res.json({ message: '✅ Progress saved!' });
});

app.get('/api/progress/:userId/:roleId', function(req, res) {
  const progress = db.prepare(
    'SELECT * FROM progress WHERE user_id = ? AND role_id = ?'
  ).all(req.params.userId, req.params.roleId);
  res.json(progress);
});

const PORT = 3000;
app.listen(PORT, function() {
  console.log('🚀 Server running on http://localhost:3000');
});