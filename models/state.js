const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class State extends Model {}
State.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false }
}, { sequelize, modelName: 'State', tableName: 'states' });

module.exports = State;