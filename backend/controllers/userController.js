const asyncHandler = require('../utils/asyncHandler');
const userServices = require('../services/userServices');

const getMe = asyncHandler(async (req, res) => {
  res.status(200).json(req.user);
});

const getUsers = asyncHandler(async (req, res) => {
  res.status(200).json(await userServices.listUsers());
});

module.exports = { getMe, getUsers };
