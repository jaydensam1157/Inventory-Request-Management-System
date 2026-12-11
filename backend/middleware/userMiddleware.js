const roles = require('../config/roles');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateUser = (req, res, next) => {
  const { username, email, password, role } = req.body ?? {};

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'username, email and password are required' });
  }

  if ([username, email, password].some((value) => typeof value !== 'string')) {
    return res.status(400).json({ message: 'username, email and password must be strings' });
  }

  if (!username.trim()) {
    return res.status(400).json({ message: 'username cannot be empty' });
  }

  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  if (role !== undefined && !roles.includes(String(role).toUpperCase())) {
    return res.status(400).json({ message: 'Invalid role' });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, username, password } = req.body ?? {};

  if ((!email && !username) || !password) {
    return res.status(400).json({ message: 'email and password are required' });
  }

  if (typeof password !== 'string' || (email && typeof email !== 'string') || (username && typeof username !== 'string')) {
    return res.status(400).json({ message: 'email and password must be strings' });
  }

  next();
};

module.exports = { validateUser, validateLogin };
