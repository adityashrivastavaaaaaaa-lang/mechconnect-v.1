import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, Home, Calendar } from 'lucide-react';

const JobCompleted = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { jobDetails, duration } = location.state || {};

    const earnings = jobDetails?.earnings || 280;
    const todayTotal = 1250 + earnings;

    const formatDuration = (seconds) => {
        const mins = Math.floor(seconds / 60);
        return `${mins} mins`;
    };

    return (
        <div className="min-h-screen bg-navy-900 text-white p-6 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                {/* Success Animation */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                        className="w-24 h-24 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                        <CheckCircle size={56} className="text-success" />
                    </motion.div>
                    <h1 className="text-3xl font-bold mb-2">🎉 Job Completed!</h1>
                    <p className="text-text-secondary">Great work! Payment confirmed</p>
                </div>

                {/* Earnings Card */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-success/20 to-emerald-600/20 border-2 border-success/30 rounded-2xl p-6 mb-6"
                >
                    <p className="text-sm text-success font-bold uppercase mb-2">You Earned</p>
                    <p className="text-5xl font-bold text-white mb-1">₹{earnings}</p>
                    <p className="text-xs text-text-secondary">Added to your wallet</p>
                </motion.div>

                {/* Job Summary */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
                    <h3 className="font-bold text-white mb-4">Job Summary</h3>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-text-secondary">Service</span>
                            <span className="font-bold text-white">{jobDetails?.service || 'Flat Tyre Repair'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-text-secondary">Duration</span>
                            <span className="font-bold text-white">{formatDuration(duration || 1500)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-text-secondary">Customer</span>
                            <span className="font-bold text-white">{jobDetails?.customerName || 'Aditya S.'}</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-navy-700">
                            <span className="text-text-secondary">Today's Total</span>
                            <span className="font-bold text-success">₹{todayTotal}</span>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-1">Today's Jobs</p>
                        <p className="text-2xl font-bold text-white">4</p>
                        <div className="flex items-center gap-1 mt-1">
                            <TrendingUp size={12} className="text-success" />
                            <span className="text-xs text-success font-bold">+1</span>
                        </div>
                    </div>
                    <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-1">Avg Rating</p>
                        <p className="text-2xl font-bold text-white">4.8</p>
                        <p className="text-xs text-text-secondary mt-1">⭐⭐⭐⭐⭐</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-[0_0_20px_rgba(31,106,255,0.3)] hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                    >
                        <Home size={20} />
                        Back to Dashboard
                    </button>
                    <button
                        onClick={() => navigate('/earnings')}
                        className="w-full py-3 text-text-secondary font-bold flex items-center justify-center gap-2 hover:text-white transition-colors"
                    >
                        <Calendar size={20} />
                        View Earnings
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default JobCompleted;
