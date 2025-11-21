const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/budgetController');

router.use(auth);
router.post('/', controller.setBudget);
router.get('/', controller.getBudgetsForMonth);
router.delete('/:id', controller.deleteBudget);

module.exports = router;
