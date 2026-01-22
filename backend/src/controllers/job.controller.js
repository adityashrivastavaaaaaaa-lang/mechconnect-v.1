const Job = require('../models/Job.model');
const { getIO } = require('../config/socket');

// SOS Creation (Real-time trigger)
exports.createSOS = async (req, res) => {
    try {
        const { lat, lng, serviceType = 'Flat Tyre', vehicleId } = req.body;

        const job = new Job({
            customerId: req.user.userId,
            jobType: 'SOS',
            status: 'PENDING',
            location: { lat, lng },
            serviceType,
            bikeId: vehicleId
        });

        await job.save();

        const io = getIO();
        const jobData = { ...job.toObject(), id: job._id };

        // 1. Notify Admin
        io.to('admin_room').emit('NEW_SOS', jobData);

        // 2. Notify Partners
        io.emit('NEW_JOB_AVAILABLE', jobData);

        res.status(201).json(job);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Create a new job (Standard)
exports.createJob = async (req, res) => {
    try {
        const job = new Job({
            ...req.body,
            customerId: req.user.userId,
            timeline: [{ status: 'PENDING' }]
        });
        await job.save();
        res.status(201).json(job);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get jobs for a user
exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ $or: [{ customerId: req.user.userId }, { partnerId: req.user.userId }] }).sort({ createdAt: -1 });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Admin: Assign Mechanic (Override)
exports.assignMechanic = async (req, res) => {
    try {
        const { jobId, mechanicId } = req.body;
        const job = await Job.findByIdAndUpdate(jobId, {
            partnerId: mechanicId,
            status: 'ASSIGNED',
            $push: { timeline: { status: 'ASSIGNED' } }
        }, { new: true }).populate('partnerId', 'name phone location');

        // Notify via Socket
        const io = getIO();
        io.to(`job:${jobId}`).emit('JOB_REASSIGNED', job);
        io.to(`job:${jobId}`).emit('JOB_ASSIGNED', job); // For partner

        res.json(job);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Partner: Update Status (REST Fallback)
exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const job = await Job.findOneAndUpdate(
            { _id: req.params.id, partnerId: req.user.userId },
            {
                status,
                $push: { timeline: { status } }
            },
            { new: true }
        );

        if (job) {
            const io = getIO();
            io.to(`job:${job._id}`).emit('STATUS_CHANGED', status);
        }

        res.json(job);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
