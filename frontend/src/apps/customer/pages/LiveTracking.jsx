import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Star, Navigation, Clock, CheckCircle, MessageCircle } from 'lucide-react';

const LiveTracking = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { service, partner } = location.state || {};

    const [status, setStatus] = useState('dispatched');
    const [eta, setEta] = useState('12 min');

    // Mock partner data
    const partnerData = partner || {
        name: 'Rajesh Kumar',
        rating: 4.8,
        vehicle: 'Honda Activa',
        phone: '+91 98765 43210',
        photo: null,
    };

    // Timeline stages
    const timeline = [
        { id: 'dispatched', label: 'Partner Assigned', time: '2:30 PM', completed: true },
        { id: 'enroute', label: 'On the Way', time: '2:35 PM', completed: status !== 'dispatched' },
        { id: 'arrived', label: 'Arrived', time: 'ETA 12 min', completed: false },
        { id: 'working', label: 'Work in Progress', time: 'Pending', completed: false },
        { id: 'completed', label: 'Completed', time: 'Pending', completed: false },
    ];

    useEffect(() => {
        // Simulate status updates
        const timer1 = setTimeout(() => {
            setStatus('enroute');
            setEta('8 min');
        }, 5000);

        const timer2 = setTimeout(() => {
            setStatus('arrived');
            setEta('Arrived');
        }, 15000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, []);

    return (
        <div className="h-screen flex flex-col bg-slate-50">
            {/* Map Area (Simulated) */}
            <div className="flex-1 relative bg-gradient-to-br from-blue-100 to-blue-50">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <MapPin size={48} className="text-primary mx-auto mb-2" />
                        <p className="text-slate-600 font-bold">Live Map Integration</p>
                        <p className="text-xs text-slate-400">Google Maps / Mapbox</p>
                    </div>
                </div>

                {/* Partner Marker (Animated) */}
                <motion.div
                    animate={{
                        top: ['30%', '40%', '45%'],
                        left: ['20%', '35%', '50%']
                    }}
                    transition={{ duration: 15, ease: "linear" }}
                    className="absolute"
                >
                    <div className="relative">
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg border-4 border-white"
                        >
                            <Navigation size={20} className="text-white" />
                        </motion.div>
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg whitespace-nowrap text-xs font-bold">
                            {partnerData.name}
                        </div>
                    </div>
                </motion.div>

                {/* Customer Marker */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                        <MapPin size={20} className="text-white" fill="white" />
                    </div>
                </div>

                {/* ETA Badge */}
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white rounded-full px-6 py-3 shadow-2xl">
                    <div className="flex items-center gap-2">
                        <Clock size={18} className="text-primary" />
                        <div>
                            <p className="text-xs text-slate-500 font-bold uppercase">ETA</p>
                            <p className="text-lg font-bold text-slate-800">{eta}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Sheet */}
            <div className="bg-white rounded-t-3xl shadow-2xl max-h-[60vh] overflow-y-auto">
                {/* Partner Details */}
                <div className="p-6 border-b border-slate-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                            {partnerData.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-800 text-lg">{partnerData.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                                <Star size={14} className="text-yellow-500" fill="currentColor" />
                                <span className="text-sm font-bold text-slate-600">{partnerData.rating}</span>
                                <span className="text-slate-400 text-xs">• {partnerData.vehicle}</span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <a
                                href={`tel:${partnerData.phone}`}
                                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg"
                            >
                                <Phone size={20} className="text-white" />
                            </a>
                            <button className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                                <MessageCircle size={20} className="text-slate-600" />
                            </button>
                        </div>
                    </div>

                    {/* Service Info */}
                    <div className="bg-blue-50 rounded-xl p-3 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold">Service</p>
                            <p className="font-bold text-slate-800">{service?.name || 'Battery Jumpstart'}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-slate-500 uppercase font-bold">Amount</p>
                            <p className="text-lg font-bold text-primary">₹{service?.price || 199}</p>
                        </div>
                    </div>
                </div>

                {/* Job Timeline */}
                <div className="p-6">
                    <h3 className="font-bold text-slate-800 mb-4">Job Progress</h3>
                    <div className="space-y-4">
                        {timeline.map((stage, index) => (
                            <div key={stage.id} className="flex items-start gap-3">
                                <div className="relative">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${stage.completed
                                            ? 'bg-success text-white'
                                            : 'bg-slate-200 text-slate-400'
                                        }`}>
                                        {stage.completed ? (
                                            <CheckCircle size={16} fill="currentColor" />
                                        ) : (
                                            <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                                        )}
                                    </div>
                                    {index < timeline.length - 1 && (
                                        <div className={`absolute top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 ${stage.completed ? 'bg-success' : 'bg-slate-200'
                                            }`}></div>
                                    )}
                                </div>
                                <div className="flex-1 pb-4">
                                    <p className={`font-bold ${stage.completed ? 'text-slate-800' : 'text-slate-400'}`}>
                                        {stage.label}
                                    </p>
                                    <p className="text-xs text-slate-500">{stage.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Support */}
                <div className="p-6 bg-slate-50 border-t border-slate-100">
                    <button className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-colors">
                        Cancel Service
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LiveTracking;
