const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Inventory extends Model {}

Inventory.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  descripcion: { type: DataTypes.TEXT, allowNull: true },
  brandId: { type: DataTypes.INTEGER },
  typeId: { type: DataTypes.INTEGER },
  stateId: { type: DataTypes.INTEGER }
}, { sequelize, modelName: 'Inventory', tableName: 'inventories' });

module.exports = Inventory;