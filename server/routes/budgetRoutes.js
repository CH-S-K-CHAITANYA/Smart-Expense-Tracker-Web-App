const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getBudgets,
  createOrUpdateBudget,
  deleteBudget
} = require('../controllers/budgetController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getBudgets);

router.post(
  '/',
  [
    body('category').notEmpty().withMessage('Category is required'),
    body('limit').isFloat({ min: 0 }).withMessage('Limit must be a positive number'),
    body('month').isInt({ min: 1, max: 12 }).withMessage('Month must be between 1 and 12'),
    body('year').isInt({ min: 2020, max: 2100 }).withMessage('Please provide a valid year')
  ],
  createOrUpdateBudget
);

router.delete('/:id', deleteBudget);

module.exports = router;