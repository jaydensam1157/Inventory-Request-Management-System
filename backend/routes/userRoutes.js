const express = require('express');
const { getMe, getUsers } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/me', getMe);
router.get('/', authorize('ADMIN'), getUsers);

module.exports = router;
