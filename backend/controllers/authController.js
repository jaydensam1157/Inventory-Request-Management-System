const asyncHandler = require('../utils/asyncHandler');
const authServices = require('../services/authServices');

const register = asyncHandler(async (req, res) => {
  const result = await authServices.registerUser(req.body);
  res.status(201).json({ message: 'User registered successfully', ...result });
});

const login = asyncHandler(async (req, res) => {
  const result = await authServices.loginUser(req.body);
  res.status(200).json({ message: 'Login successful', ...result });
});

module.exports = { register, login };
