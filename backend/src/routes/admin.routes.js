const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const jobController = require('../controllers/job.controller');

router.get('/stats', adminController.getStats);
router.post('/jobs/assign', jobController.assignMechanic);

module.exports = router;
