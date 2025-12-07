const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { User } = require('../models');
const { verifyToken, hasRole } = require('../middlewares/auth');

// Crear usuario (solo admin)
router.post('/', verifyToken, hasRole('administrador'), async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    if (!nombre || !email || !password || !rol) {
      return res.status(400).json({ message: 'nombre, email, password y rol son requeridos' });
    }
    if (!['administrador','docente'].includes(rol)) {
      return res.status(400).json({ message: 'rol inválido' });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: 'El email ya está en uso' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      nombre, email,
      password: hashed,
      rol
    });

    res.status(201).json({ id: newUser.id, nombre: newUser.nombre, email: newUser.email, rol: newUser.rol });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al crear usuario' });
  }
});

// (Opcional) listar usuarios (solo admin)
router.get('/', verifyToken, hasRole('administrador'), async (req, res) => {
  const users = await User.findAll({ attributes: ['id','nombre','email','rol','createdAt'] });
  res.json(users);
});

module.exports = router;