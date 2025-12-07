const sequelize = require('../config/db');
const User = require('./user');
const Inventory = require('./inventory');
const Brand = require('./brand');
const Type = require('./type');
const State = require('./state');

// define relaciones si las requieres (opcional)
Brand.hasMany(Inventory, { foreignKey: 'brandId' });
Type.hasMany(Inventory, { foreignKey: 'typeId' });
State.hasMany(Inventory, { foreignKey: 'stateId' });

Inventory.belongsTo(Brand, { foreignKey: 'brandId' });
Inventory.belongsTo(Type, { foreignKey: 'typeId' });
Inventory.belongsTo(State, { foreignKey: 'stateId' });

module.exports = {
  sequelize,
  User,
  Inventory,
  Brand,
  Type,
  State
};