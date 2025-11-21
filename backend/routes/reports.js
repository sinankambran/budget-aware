const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/reportController');

router.use(auth);
router.get('/monthly', controller.monthlyReport);

module.exports = router;
