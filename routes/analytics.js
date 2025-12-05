const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { auth, isResearcher } = require('../middleware/auth');

router.get('/statistics', auth, isResearcher, analyticsController.getStatistics);
router.get('/export', auth, isResearcher, analyticsController.exportData);
router.get('/trends', auth, isResearcher, analyticsController.getTrends);

module.exports = router;
