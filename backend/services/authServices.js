const jwt = require('jsonwebtoken');
const User = require('../models/User');
const httpError = require('../utils/httpError');

const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

const registerUser = async ({ username, email, password, role }) => {
  const normalizedEmail = email.trim().toLowerCase();

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) throw httpError(409, 'Email is already registered');

  const user = await User.create({
    username: username.trim(),
    email: normalizedEmail,
    password,
    role: role ? String(role).toUpperCase() : 'STAFF',
  });

  return { token: generateToken(user), user };
};

const loginUser = async ({ email, username, password }) => {
  const query = email
    ? { email: String(email).trim().toLowerCase() }
    : { username: String(username).trim() };

  const user = await User.findOne(query).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw httpError(401, 'Invalid email or password');
  }

  return { token: generateToken(user), user };
};

module.exports = { registerUser, loginUser };
