const express = require('express');
const { register, login } = require('../controllers/authController');
const { validateUser, validateLogin } = require('../middleware/userMiddleware');

const router = express.Router();

router.post('/register', validateUser, register);
router.post('/login', validateLogin, login);

module.exports = router;
