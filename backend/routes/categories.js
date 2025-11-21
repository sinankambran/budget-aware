const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/categoryController');

router.use(auth);
router.post('/', controller.createCategory);
router.get('/', controller.getCategories);
router.put('/:id', controller.updateCategory);
router.delete('/:id', controller.deleteCategory);

module.exports = router;
