import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Zap, CheckCircle, TrendingUp, Clock, Shield, Battery, Wrench } from 'lucide-react';
import SwipeButton from '@mechconnect/shared/components/SwipeButton';
import { useSocket } from '@mechconnect/shared/context/SocketContext';

const Dashboard = () => {
    const { socket } = useSocket();
    const [isOnline, setIsOnline] = useState(false);
    const [incomingJob, setIncomingJob] = useState(null);
    const [countdown, setCountdown] = useState(10);
    const navigate = useNavigate();

    // Mock partner data
    const partner = {
        name: 'Rajesh Kumar',
        verified: true,
        city: 'Gurgaon',
        radius: '5km',
        todayEarnings: 1250,
        todayJobs: 3,
        weekEarnings: 6480,
        weekChange: '+12%',
        services: ['Flat Tyre', 'Battery Jump', 'EV Diagnostics'],
    };

    // Real-time Job Listener
    useEffect(() => {
        if (!socket || !isOnline) return;

        socket.on('NEW_JOB_AVAILABLE', (job) => {
            console.log('🔔 New Job Alert:', job);
            setIncomingJob({
                id: job.id || job._id,
                service: job.serviceType || 'Emergency SOS',
                distance: 2.1, // Mock distance, real app would calc
                earnings: 280, // Mock price logic
                location: 'Sector 29', // Mock reverse geocoding
                customerName: 'Customer (Live)',
            });
            setCountdown(10);

            // Start countdown
            const timer = setInterval(() => {
                setCountdown(prev => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        setIncomingJob(null); // Auto-reject
                        return 10;
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        });

        return () => {
            socket.off('NEW_JOB_AVAILABLE');
        };
    }, [socket, isOnline]);

    const handleGoOnline = () => {
        setIsOnline(true);
        // User waits for real jobs now
    };

    const handleAcceptJob = () => {
        if (!incomingJob) return;

        console.log('✅ Accepting Job:', incomingJob.id);
        socket.emit('ACCEPT_JOB', { jobId: incomingJob.id });

        setIncomingJob(null);
        // Navigate to Navigation page
        // In real flow, we wait for JOB_ASSIGNED event, but for UI responsiveness we can go
        // Or better: Listen to JOB_ASSIGNED in a global handler or here.
        navigate('/navigation', { state: { jobDetails: incomingJob } });
    };

    return (
        <div className="min-h-screen bg-navy-900 text-white pb-24">
            {/* Header */}
            <div className="bg-navy-800/50 backdrop-blur-md p-6 border-b border-navy-600">
                <div className="flex items-start justify-between mb-3">
                    <div>
                        <h1 className="text-2xl font-bold">Hello, {partner.name} 👋</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <CheckCircle size={16} className="text-success" fill="currentColor" />
                            <span className="text-sm text-success font-bold">Verified Mechanic</span>
                        </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${isOnline ? 'bg-success/20 text-success shadow-[0_0_10px_rgba(34,197,94,0.3)]' : 'bg-danger/20 text-danger'
                        }`}>
                        {isOnline ? '🟢 ONLINE' : '🔴 OFFLINE'}
                    </div>
                </div>
                <div className="flex items-center gap-2 text-text-secondary text-sm">
                    <MapPin size={14} />
                    <span>{partner.city} • {partner.radius} radius</span>
                </div>
            </div>

            {/* Earnings Summary */}
            <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-navy-800 border border-navy-700 rounded-2xl p-4">
                        <p className="text-text-secondary text-xs uppercase font-bold mb-1">Today</p>
                        <p className="text-3xl font-bold text-white">₹{partner.todayEarnings}</p>
                        <p className="text-xs text-text-secondary mt-1">{partner.todayJobs} jobs completed</p>
                    </div>
                    <div className="bg-navy-800 border border-navy-700 rounded-2xl p-4">
                        <p className="text-text-secondary text-xs uppercase font-bold mb-1">This Week</p>
                        <p className="text-3xl font-bold text-white">₹{partner.weekEarnings}</p>
                        <div className="flex items-center gap-1 mt-1">
                            <TrendingUp size={12} className="text-success" />
                            <span className="text-xs text-success font-bold">{partner.weekChange}</span>
                        </div>
                    </div>
                </div>

                {/* Online/Offline State */}
                {!isOnline ? (
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-navy-800 border border-navy-700 rounded-2xl p-6 text-center mb-6"
                    >
                        <div className="mb-4">
                            <div className="w-16 h-16 bg-danger/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                <div className="w-12 h-12 bg-danger/20 rounded-full flex items-center justify-center">
                                    <div className="w-3 h-3 bg-danger rounded-full"></div>
                                </div>
                            </div>
                            <p className="text-text-secondary text-sm mb-1">You are currently offline</p>
                            <p className="text-text-secondary text-xs">Go online to start receiving job requests</p>
                        </div>
                        <button
                            onClick={handleGoOnline}
                            className="w-full bg-primary hover:bg-blue-600 py-4 rounded-xl text-white text-lg font-bold shadow-[0_0_20px_rgba(31,106,255,0.4)] transition-all"
                        >
                            GO ONLINE
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-navy-800 border-2 border-success/30 rounded-2xl p-6 text-center mb-6"
                    >
                        <div className="relative">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3"
                            >
                                <div className="w-12 h-12 bg-success/30 rounded-full flex items-center justify-center">
                                    <div className="w-3 h-3 bg-success rounded-full"></div>
                                </div>
                            </motion.div>
                            <p className="text-success text-lg font-bold mb-1">🟢 ONLINE</p>
                            <p className="text-text-secondary text-sm">Waiting for jobs...</p>
                            <p className="text-text-secondary text-xs mt-1">Avg wait: 5–10 mins</p>
                        </div>
                        <button
                            onClick={() => setIsOnline(false)}
                            className="w-full mt-4 bg-navy-700 hover:bg-navy-600 py-3 rounded-xl text-white text-sm font-bold border border-navy-600 transition-all"
                        >
                            Go Offline
                        </button>
                    </motion.div>
                )}

                {/* Peak Time Alert */}
                <div className="bg-gradient-to-r from-warning/10 to-transparent border border-warning/30 rounded-2xl p-4 mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-warning/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Zap className="text-warning" size={20} fill="currentColor" />
                    </div>
                    <div>
                        <p className="font-bold text-white text-sm">⚡ Peak Time Now</p>
                        <p className="text-xs text-text-secondary">More jobs between 6–9 PM</p>
                    </div>
                </div>

                {/* Services Enabled */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-4">
                    <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                        <Shield size={18} className="text-primary" />
                        Services Enabled
                    </h3>
                    <div className="space-y-2">
                        {partner.services.map((service, index) => (
                            <div key={index} className="flex items-center gap-3 bg-navy-900 rounded-lg p-2 border border-navy-700">
                                <CheckCircle size={16} className="text-success" />
                                <span className="text-sm text-text-secondary">{service}</span>
                                {service.includes('EV') && (
                                    <span className="ml-auto bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                                        <Zap size={10} fill="currentColor" /> EV Certified
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Job Alert Modal */}
            <AnimatePresence>
                {incomingJob && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-navy-900/95 backdrop-blur-md z-50 flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 50 }}
                            className="w-full max-w-md"
                        >
                            {/* Countdown Timer */}
                            <div className="text-center mb-6">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                    className="w-20 h-20 bg-danger/20 rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-danger shadow-[0_0_30px_rgba(239,68,68,0.4)]"
                                >
                                    <span className="text-3xl font-bold text-danger">{countdown}</span>
                                </motion.div>
                                <p className="text-text-secondary text-sm">Auto-reject in {countdown}s</p>
                            </div>

                            {/* Job Details */}
                            <div className="bg-navy-800 border-2 border-primary rounded-3xl p-6 mb-6 shadow-2xl">
                                <div className="text-center mb-6">
                                    <h2 className="text-2xl font-bold text-white mb-1">🚨 NEW JOB</h2>
                                    <p className="text-primary font-bold">{incomingJob.distance} km away</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="bg-navy-900 rounded-xl p-4 border border-navy-700">
                                        <p className="text-text-secondary text-xs uppercase font-bold mb-1">Service</p>
                                        <p className="text-xl font-bold text-white">{incomingJob.service}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-navy-900 rounded-xl p-4 border border-navy-700">
                                            <p className="text-text-secondary text-xs uppercase font-bold mb-1">Earnings</p>
                                            <p className="text-2xl font-bold text-success">₹{incomingJob.earnings}</p>
                                        </div>
                                        <div className="bg-navy-900 rounded-xl p-4 border border-navy-700">
                                            <p className="text-text-secondary text-xs uppercase font-bold mb-1">Customer</p>
                                            <p className="text-lg font-bold text-white">{incomingJob.customerName}</p>
                                        </div>
                                    </div>

                                    <div className="bg-navy-900 rounded-xl p-4 flex items-start gap-2 border border-navy-700">
                                        <MapPin size={16} className="text-primary mt-1" />
                                        <div>
                                            <p className="text-text-secondary text-xs uppercase font-bold mb-1">Location</p>
                                            <p className="text-sm text-white">{incomingJob.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Swipe to Accept */}
                            <SwipeButton
                                onSwipe={handleAcceptJob}
                                text="SWIPE TO ACCEPT"
                                color="bg-success shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                            />

                            <button
                                onClick={() => setIncomingJob(null)}
                                className="w-full mt-4 py-3 text-text-secondary text-sm font-bold hover:text-white transition-colors"
                            >
                                Reject
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
