const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

let comments = [];

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Devuelve todos los comentarios
app.get('/api/comments', (req, res) => {
  res.json(comments);
});

// guarda un nuevo comentario
app.post('/api/comments', (req, res) => {
  const { name, role, comment } = req.body;

  if (!name || !comment) {
    return res.status(400).json({ error: 'Nombre y comentario son requeridos.' });
  }

  const newComment = {
    id:        Date.now(),
    name:      name.substring(0, 40),
    role:      role || 'Otro',
    comment:   comment.substring(0, 400),
    createdAt: new Date().toISOString()
  };

  comments.push(newComment);
  res.status(201).json(newComment);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor STEAMlab corriendo en http://localhost:${PORT}`);
});
