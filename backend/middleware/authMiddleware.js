const jwt = require('jsonwebtoken');
const User = require('../models/User');
const httpError = require('../utils/httpError');
const asyncHandler = require('../utils/asyncHandler');

// Checks the JWT and puts the logged-in user on req.user.
// The user is read from the database on every call, so the role is always current.
const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw httpError(401, 'Not authorized: token missing');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    throw httpError(401, 'Not authorized: token invalid or expired');
  }

  const user = await User.findById(decoded.id);
  if (!user) throw httpError(401, 'Not authorized: user no longer exists');

  req.user = user;
  next();
});

// Allows only the listed roles, e.g. authorize('ADMIN')
const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return next(httpError(403, 'Forbidden: you do not have permission for this action'));
  }
  next();
};

module.exports = { protect, authorize };
