import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navigation as NavigationIcon, Phone, MapPin, Clock } from 'lucide-react';
import { useSocket } from '@mechconnect/shared/context/SocketContext';

const Navigation = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { socket } = useSocket();
    const { jobDetails } = location.state || {};

    const [eta, setEta] = useState('12 mins');
    const [distance, setDistance] = useState('3.2 km');

    // Sync: Live Location (Rule #5)
    useEffect(() => {
        if (!socket || !jobDetails?.id) return;

        const interval = setInterval(() => {
            // Mock location updates (Simulates moving partner)
            const lat = 28.4595 + (Math.random() * 0.0005 - 0.00025);
            const lng = 77.0266 + (Math.random() * 0.0005 - 0.00025);

            console.log('📡 Syncing Location:', { lat, lng });
            socket.emit('PARTNER_LOCATION', {
                jobId: jobDetails.id,
                lat,
                lng
            });
        }, 3000); // 3 seconds sync

        return () => clearInterval(interval);
    }, [socket, jobDetails]);

    // Sync: Status Update (Rule #6)
    const handleArrived = () => {
        if (socket && jobDetails?.id) {
            socket.emit('UPDATE_STATUS', {
                jobId: jobDetails.id,
                status: 'ARRIVED'
            });
        }
        navigate('/arrived', { state: { jobDetails } });
    };

    const handleCall = () => {
        window.location.href = `tel:${jobDetails?.customerPhone || '+919876543210'}`;
    };

    const openMaps = () => {
        const url = `https://www.google.com/maps/dir/?api=1&destination=${customerLocation.lat},${customerLocation.lng}`;
        window.open(url, '_blank');
    };

    return (
        <div className="min-h-screen bg-navy-900 text-white pb-24">
            {/* Map Placeholder */}
            <div className="h-96 bg-navy-800 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <NavigationIcon size={64} className="text-primary mx-auto mb-4" />
                        <p className="text-text-secondary">Map Integration</p>
                        <p className="text-xs text-text-secondary mt-1">Google Maps / Mapbox</p>
                    </div>
                </div>

                {/* ETA Card */}
                <div className="absolute top-4 left-4 right-4 bg-navy-800 border border-navy-700 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">ETA</p>
                            <p className="text-2xl font-bold text-white">{eta}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Distance</p>
                            <p className="text-xl font-bold text-primary">{distance}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Customer Details */}
            <div className="p-6">
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-4">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h2 className="text-xl font-bold text-white mb-1">Customer Location</h2>
                            <div className="flex items-start gap-2 text-text-secondary text-sm">
                                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="font-bold text-white">{customerLocation.address}</p>
                                    <p className="text-xs">{customerLocation.landmark}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Job Details */}
                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-navy-700">
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Service</p>
                            <p className="font-bold text-white">{jobDetails?.service || 'Flat Tyre'}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Earnings</p>
                            <p className="font-bold text-success">₹{jobDetails?.earnings || 280}</p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <button
                        onClick={openMaps}
                        className="py-4 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors"
                    >
                        <NavigationIcon size={20} />
                        Open Maps
                    </button>
                    <button
                        onClick={handleCall}
                        className="py-4 bg-navy-700 border border-navy-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-navy-600 transition-colors"
                    >
                        <Phone size={20} />
                        Call Customer
                    </button>
                </div>

                {/* Arrived Button */}
                <button
                    onClick={handleArrived}
                    className="w-full py-4 bg-success text-white font-bold rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:bg-green-600 transition-all"
                >
                    I've Arrived
                </button>

                {/* Instructions */}
                <div className="mt-6 bg-navy-800/50 border border-navy-700 rounded-xl p-4">
                    <p className="text-xs text-text-secondary font-bold uppercase mb-2">Instructions</p>
                    <ul className="text-sm text-text-secondary space-y-1">
                        <li>• Follow GPS directions to customer location</li>
                        <li>• Call customer if you can't find the location</li>
                        <li>• Mark "I've Arrived" when you reach</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navigation;
