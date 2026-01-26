import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Clock } from 'lucide-react';
import axios from 'axios';
import { useSocket } from '@mechconnect/shared/context/SocketContext';
import { API_URL } from '@mechconnect/shared/config';

const SearchingPartner = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { service, location: serviceLocation, price } = location.state || {};

    const [dots, setDots] = useState('');
    const [eta, setEta] = useState(null);

    const { socket } = useSocket();
    const [jobId, setJobId] = useState(null);

    useEffect(() => {
        // Animated dots
        const dotsInterval = setInterval(() => {
            setDots(prev => prev.length >= 3 ? '' : prev + '.');
        }, 500);

        // Real-time Job Creation
        const createJob = async () => {
            try {
                // Determine Coordinates
                const lat = serviceLocation?.lat || 28.4595;
                const lng = serviceLocation?.lng || 77.0266;

                const token = localStorage.getItem('customerToken');
                if (!token) {
                    console.error('No customer token found');
                    // Fallback to mock for demo safety if not logged in
                    setupMockPartner();
                    return;
                }

                // Call Backend API (Source of Truth)
                const res = await axios.post(`${API_URL}/api/jobs/sos`, {
                    lat,
                    lng,
                    serviceType: service?.name || 'Emergency SOS',
                    vehicleId: null
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                console.log('✅ Job Created:', res.data._id);
                setJobId(res.data._id);

                // Join the room (if not handled by backend event emission logic)
                if (socket) {
                    socket.emit('JOIN_JOB', { jobId: res.data._id });
                }

            } catch (err) {
                console.error('Job Creation Failed, falling back to mock:', err);
                setupMockPartner();
            }
        };

        // Listen for Partner Assignment
        if (socket) {
            socket.on('JOB_ASSIGNED', (job) => {
                console.log('🎉 Partner Assigned:', job);
                setEta('5 min'); // In real app, calculate from job.location

                setTimeout(() => {
                    navigate('/tracking', {
                        state: {
                            service,
                            location: serviceLocation,
                            price,
                            partner: job.partnerId, // Real partner data
                            jobId: job._id
                        }
                    });
                }, 2000);
            });
        }

        const setupMockPartner = () => {
            const timer = setTimeout(() => {
                setEta('Mock 5 min');
                setTimeout(() => {
                    navigate('/tracking', {
                        state: {
                            service,
                            location: serviceLocation,
                            price,
                            partner: {
                                name: 'Demo Partner',
                                rating: 4.9,
                                vehicle: 'Service Bike',
                                phone: '9876543210'
                            }
                        }
                    });
                }, 2000);
            }, 5000);
            return timer;
        };

        createJob();

        return () => {
            clearInterval(dotsInterval);
            if (socket) socket.off('JOB_ASSIGNED');
        };
    }, [navigate, service, serviceLocation, price, socket]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 to-blue-50 flex flex-col items-center justify-center p-6">
            {/* Animated Search Icon */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 360],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-primary/30"
            >
                <Search className="text-white" size={40} />
            </motion.div>

            {/* Status Text */}
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
                {eta ? 'Partner Found!' : `Searching for partner${dots}`}
            </h2>
            <p className="text-slate-600 text-center mb-8">
                {eta ? `Arriving in ${eta}` : 'Finding the best mechanic near you'}
            </p>

            {/* Service Details Card */}
            <div className="w-full max-w-sm bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                        <MapPin className="text-primary" size={20} />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-slate-500 font-bold uppercase">Service Location</p>
                        <p className="font-bold text-slate-800 text-sm">{serviceLocation?.line1}</p>
                    </div>
                </div>

                <div className="bg-surface p-3 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-500 uppercase font-bold">Service</p>
                        <p className="font-bold text-slate-800">{service?.name}</p>
                    </div>
                    <p className="text-lg font-bold text-primary">₹{price?.toFixed(0)}</p>
                </div>
            </div>

            {/* Ripple Animation */}
            <div className="absolute bottom-20">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-32 h-32 border-4 border-primary/30 rounded-full"
                        animate={{
                            scale: [1, 2, 2],
                            opacity: [0.5, 0.3, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.6,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default SearchingPartner;
