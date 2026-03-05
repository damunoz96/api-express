const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// GET /users — Obtener todos
router.get('/', async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// GET /users/:id — Obtener uno
router.get('/:id', async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: parseInt(req.params.id) },
  });
  if (!user) return res.status(404).json({ message: 'No encontrado' });
  res.json(user);
});

// POST /users — Crear
router.post('/', async (req, res) => {
  const { id, ...data} = req.body; //
  const newUser = await prisma.user.create({
    data,
  });
  res.status(201).json(newUser);
});

// PUT /users/:id — Actualizar
router.put('/:id', async (req, res) => {
  const user = await prisma.user.update({
    where: { id: parseInt(req.params.id) },
    data: req.body,
  });
  res.json(user);
});

// DELETE /users/:id — Eliminar
router.delete('/:id', async (req, res) => {
  await prisma.user.delete({
    where: { id: parseInt(req.params.id) },
  });
  res.json({ message: 'Eliminado' });
});


module.exports = router;
