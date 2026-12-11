const express = require('express');
const controller = require('../controllers/inventoryController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // every inventory route needs a valid JWT

router.get('/', controller.getItems);
router.get('/:id', controller.getItem);

router.post('/', authorize('ADMIN'), controller.createItem);
router.put('/:id', authorize('ADMIN'), controller.updateItem);
router.patch('/:id', authorize('ADMIN'), controller.updateItem);
router.delete('/:id', authorize('ADMIN'), controller.deleteItem);

module.exports = router;
