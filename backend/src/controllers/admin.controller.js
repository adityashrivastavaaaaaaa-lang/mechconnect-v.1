const User = require('../models/User.model');
const Job = require('../models/Job.model');
const Inventory = require('../models/Inventory.model');

// Get system stats
exports.getStats = async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const jobCount = await Job.countDocuments();
        const revenueAgg = await Job.aggregate([
            { $match: { status: 'BILLED' } },
            { $group: { _id: null, total: { $sum: "$costBreakdown.total" } } }
        ]);
        const totalRevenue = revenueAgg[0]?.total || 0;

        const lowStockCount = await Inventory.countDocuments({
            $expr: { $lte: ["$quantity", "$lowStockThreshold"] }
        });

        const activeJobs = await Job.countDocuments({
            status: { $in: ['PENDING', 'DISPATCHED', 'IN_PROGRESS'] }
        });

        res.json({
            userCount,
            jobCount,
            totalRevenue,
            activeJobs,
            lowStockCount
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
