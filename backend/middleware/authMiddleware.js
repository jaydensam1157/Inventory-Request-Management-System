const jwt = require('jsonwebtoken');
const User = require('../models/User');
const httpError = require('../utils/httpError');
const asyncHandler = require('../utils/asyncHandler');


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


const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return next(httpError(403, 'Forbidden: you do not have permission for this action'));
  }
  next();
};

module.exports = { protect, authorize };
