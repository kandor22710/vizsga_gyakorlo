const express = require('express');
const router = express.Router();
const zenekarController = require('../controllers/zenekarController');

router.get('/zenekar', zenekarController.getZenekarok);
router.post('/ujzenekar', zenekarController.addZenekar);
router.get('/stilus', zenekarController.getStilusok);

module.exports = router;