const express = require('express');
const router = express.Router();
const {
  getSummary,
  getCategoryData,
  getMonthlyData
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/summary', getSummary);
router.get('/category-data', getCategoryData);
router.get('/monthly-data', getMonthlyData);

module.exports = router;