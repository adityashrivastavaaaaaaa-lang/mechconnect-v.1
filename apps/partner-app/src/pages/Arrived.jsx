import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Phone } from 'lucide-react';
import SwipeButton from '@mechconnect/shared/components/SwipeButton';

const Arrived = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { jobDetails } = location.state || {};

    const handleStartJob = () => {
        navigate('/start-job', { state: { jobDetails } });
    };

    const handleCall = () => {
        window.location.href = `tel:${jobDetails?.customerPhone || '+919876543210'}`;
    };

    return (
        <div className="min-h-screen bg-navy-900 text-white p-6 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                {/* Success Icon */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                        className="w-24 h-24 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                        <CheckCircle size={48} className="text-success" />
                    </motion.div>
                    <h1 className="text-2xl font-bold mb-2">You've Arrived!</h1>
                    <p className="text-text-secondary">Customer has been notified</p>
                </div>

                {/* Job Details */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Service</p>
                            <p className="font-bold text-white">{jobDetails?.service || 'Flat Tyre'}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Earnings</p>
                            <p className="font-bold text-success">₹{jobDetails?.earnings || 280}</p>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-navy-700">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-2">Customer</p>
                        <p className="font-bold text-white mb-1">{jobDetails?.customerName || 'Aditya S.'}</p>
                        <button
                            onClick={handleCall}
                            className="text-sm text-primary font-bold flex items-center gap-1 hover:text-blue-400"
                        >
                            <Phone size={14} />
                            Call Customer
                        </button>
                    </div>
                </div>

                {/* Instructions */}
                <div className="bg-warning/10 border border-warning/30 rounded-xl p-4 mb-6">
                    <p className="text-sm text-warning font-bold mb-2">⚠️ Before Starting</p>
                    <ul className="text-xs text-text-secondary space-y-1">
                        <li>• Confirm the issue with customer</li>
                        <li>• Check if you have required tools</li>
                        <li>• Inform estimated completion time</li>
                    </ul>
                </div>

                {/* Start Job Button */}
                <SwipeButton
                    onSwipe={handleStartJob}
                    text="SWIPE TO START JOB"
                    color="bg-primary shadow-[0_0_20px_rgba(31,106,255,0.4)]"
                />
            </motion.div>
        </div>
    );
};

export default Arrived;
