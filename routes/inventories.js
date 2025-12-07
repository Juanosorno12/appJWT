const express = require('express');
const router = express.Router();
const { Inventory } = require('../models');
const { verifyToken, hasRole } = require('../middlewares/auth');

// Listar inventarios (both roles)
router.get('/', verifyToken, hasRole('administrador','docente'), async (req, res) => {
  const items = await Inventory.findAll();
  res.json(items);
});

// Crear inventario (solo admin)
router.post('/', verifyToken, hasRole('administrador'), async (req, res) => {
  const { nombre, descripcion, brandId, typeId, stateId } = req.body;
  const item = await Inventory.create({ nombre, descripcion, brandId, typeId, stateId });
  res.status(201).json(item);
});

module.exports = router;