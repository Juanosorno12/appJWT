const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class User extends Model {}

User.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  password: {             // <--- nuevo campo: password (encriptado)
    type: DataTypes.STRING,
    allowNull: false
  },
  rol: {                  // <--- nuevo campo: rol (administrador|docente)
    type: DataTypes.ENUM('administrador', 'docente'),
    allowNull: false,
    defaultValue: 'docente'
  }
}, {
  sequelize,
  modelName: 'User',
  tableName: 'users',
  timestamps: true
});

module.exports = User;