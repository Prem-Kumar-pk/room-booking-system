const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', roomController.getRooms);
router.get('/:id', roomController.getRoomById);

router.post('/', protect, roomController.createRoom);
router.put('/:id', protect, roomController.updateRoom);
router.delete('/:id', protect, roomController.deleteRoom);

module.exports = router;