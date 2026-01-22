const express = require('express');
const router = express.Router();
const { createSOS, createJob, getJobs, assignMechanic, updateStatus } = require('../controllers/job.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/sos', authMiddleware, createSOS);
router.post('/', authMiddleware, createJob);
router.get('/', authMiddleware, getJobs);
router.post('/assign', authMiddleware, assignMechanic); // Admin
router.put('/:id/status', authMiddleware, updateStatus); // Partner fallback

module.exports = router;
