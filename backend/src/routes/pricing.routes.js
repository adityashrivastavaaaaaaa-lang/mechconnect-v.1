const express = require('express');
const router = express.Router();
const pricingController = require('../controllers/pricing.controller');

router.post('/estimate', pricingController.estimatePrice);
router.post('/config', pricingController.updatePricingConfig); // Admin only

module.exports = router;
