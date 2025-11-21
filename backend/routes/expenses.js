const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/expenseController');

router.use(auth);
router.post('/', controller.addExpense);
router.get('/', controller.getExpenses);
router.delete('/:id', controller.deleteExpense);

module.exports = router;
