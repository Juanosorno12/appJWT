const express = require('express');
const router = express.Router();
const { Brand } = require('../models');
const { verifyToken, hasRole } = require('../middlewares/auth');

router.get('/', verifyToken, hasRole('administrador','docente'), async (req, res) => {
  const lista = await Brand.findAll();
  res.json(lista);
});

router.post('/', verifyToken, hasRole('administrador'), async (req, res) => {
  const { nombre } = req.body;
  if (!nombre) return res.status(400).json({ message: 'nombre es requerido' });
  const b = await Brand.create({ nombre });
  res.status(201).json(b);
});

module.exports = router;