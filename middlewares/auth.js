const jwt = require('jsonwebtoken');
require('dotenv').config();
const { User } = require('../models'); // si lo necesitas para info adicional

function getTokenFromHeader(req) {
  const auth = req.headers['authorization'];
  if (!auth) return null;
  if (!auth.startsWith('Bearer ')) return null;
  return auth.slice(7);
}

const verifyToken = (req, res, next) => {
  const token = getTokenFromHeader(req);
  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    // decoded contiene payload: e.g. { id, email, rol, iat, exp }
    req.user = decoded; 
    next();
  });
};

const hasRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.rol) return res.status(403).json({ message: 'No role info' });
    if (!allowedRoles.includes(req.user.rol)) {
      return res.status(403).json({ message: 'Access denied: insufficient permissions' });
    }
    next();
  };
};

module.exports = { verifyToken, hasRole };