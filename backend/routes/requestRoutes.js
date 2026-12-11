const express = require('express');
const controller = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/', authorize('STAFF'), controller.createRequest);
router.get('/my', authorize('STAFF'), controller.getMyRequests); // must stay above '/:id'
router.get('/', authorize('ADMIN'), controller.getAllRequests);
router.get('/:id', controller.getRequestById);

router.put('/:id/approve', authorize('ADMIN'), controller.approveRequest);
router.put('/:id/reject', authorize('ADMIN'), controller.rejectRequest);
router.patch('/:id/approve', authorize('ADMIN'), controller.approveRequest);
router.patch('/:id/reject', authorize('ADMIN'), controller.rejectRequest);
router.patch('/:id/status', authorize('ADMIN'), controller.updateStatus);

module.exports = router;
