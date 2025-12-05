const express = require('express');
const router = express.Router();
const disasterController = require('../controllers/disasterController');
const { auth } = require('../middleware/auth');

router.post('/report', auth, disasterController.reportDisaster);
router.get('/list', disasterController.getDisasters);
router.get('/:id', disasterController.getDisasterById);
router.put('/:id', auth, disasterController.updateDisaster);
router.delete('/:id', auth, disasterController.deleteDisaster);

module.exports = router;
