const express = require('express');
const router = express.Router();
const jobController = require('../controllers/job.controller');
// Add middleware auth later
// router.use(authMiddleware);

router.get('/jobs', jobController.getJobs);
// router.post('/jobs/:id/accept', jobController.acceptJob);

module.exports = router;
