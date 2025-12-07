const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Brand extends Model {}
Brand.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false }
}, { sequelize, modelName: 'Brand', tableName: 'brands' });

module.exports = Brand;