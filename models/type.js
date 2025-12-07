const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Type extends Model {}
Type.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false }
}, { sequelize, modelName: 'Type', tableName: 'types' });

module.exports = Type;