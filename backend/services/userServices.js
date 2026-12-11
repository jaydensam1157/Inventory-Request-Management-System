const User = require('../models/User');

const listUsers = () => User.find().sort({ createdAt: -1 });

module.exports = { listUsers };
