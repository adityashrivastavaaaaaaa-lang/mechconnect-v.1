import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    AlertCircle, Battery, Wrench, Droplet, Truck,
    Shield, Key, Phone, MapPin, Mic, Zap
} from 'lucide-react';

const SOS = () => {
    const navigate = useNavigate();
    const [selectedService, setSelectedService] = useState(null);
    const [isVoiceActive, setIsVoiceActive] = useState(false);

    // Emergency Services
    const emergencyServices = [
        {
            id: 'battery',
            name: 'Battery Jumpstart',
            icon: <Battery />,
            eta: '15 min',
            price: 199,
            color: 'bg-yellow-500',
            desc: 'Revive dead battery on-site'
        },
        {
            id: 'puncture',
            name: 'Flat Tire Repair',
            icon: <AlertCircle />,
            eta: '20 min',
            price: 149,
            color: 'bg-orange-500',
            desc: 'On-spot puncture fixing'
        },
        {
            id: 'fuel',
            name: 'Emergency Fuel',
            icon: <Droplet />,
            eta: '15 min',
            price: 299,
            color: 'bg-blue-500',
            desc: '1-5 liters delivery'
        },
        {
            id: 'repair',
            name: 'Minor Repair',
            icon: <Wrench />,
            eta: '25 min',
            price: 399,
            color: 'bg-purple-500',
            desc: 'Small mechanical fixes'
        },
    ];

    // Towing Services
    const towingServices = [
        {
            id: 'standard',
            name: 'Standard Towing',
            icon: <Truck />,
            eta: '30 min',
            price: 599,
            color: 'bg-red-500',
            desc: 'To nearest service center'
        },
        {
            id: 'accident',
            name: 'Accident Recovery',
            icon: <Shield />,
            eta: '20 min',
            price: 899,
            color: 'bg-red-600',
            desc: 'Specialized crash lifting'
        },
        {
            id: 'longdistance',
            name: 'Long Distance',
            icon: <Truck />,
            eta: '45 min',
            price: 1499,
            color: 'bg-slate-600',
            desc: 'Up to 100 km towing'
        },
    ];

    // Support Services
    const supportServices = [
        {
            id: 'taxi',
            name: 'Taxi Assistance',
            icon: <Phone />,
            eta: '10 min',
            price: 'Free',
            color: 'bg-green-500',
            desc: 'Arrange cab for you'
        },
        {
            id: 'key',
            name: 'Key Lockout',
            icon: <Key />,
            eta: '30 min',
            price: 499,
            color: 'bg-cyan-500',
            desc: 'Lost/broken key help'
        },
    ];

    const handleServiceSelect = (service) => {
        setSelectedService(service);
        // Navigate to confirmation
        setTimeout(() => {
            navigate('/booking/searching', {
                state: {
                    service: {
                        name: service.name,
                        price: typeof service.price === 'number' ? service.price : 0,
                        time: service.eta
                    },
                    isEmergency: true
                }
            });
        }, 500);
    };

    const handleVoiceDiagnostics = () => {
        setIsVoiceActive(true);
        // Simulate voice recording
        setTimeout(() => {
            setIsVoiceActive(false);
            alert('AI Diagnostics: Likely battery issue. Dispatching Battery Jumpstart service.');
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-slate-900 text-white pb-24">
            {/* Emergency Header */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 border-b border-red-500/30">
                <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center gap-3 mb-4"
                >
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <AlertCircle className="text-white" size={28} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">🚨 Emergency SOS</h1>
                        <p className="text-red-100 text-sm">Help is on the way</p>
                    </div>
                </motion.div>

                {/* Location */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 flex items-center gap-2">
                    <MapPin size={16} className="text-red-200" />
                    <div className="flex-1">
                        <p className="text-xs text-red-200 font-bold uppercase">Your Location</p>
                        <p className="text-sm font-bold">Sector 29, Gurgaon</p>
                    </div>
                    <button className="text-xs text-red-200 font-bold">Change</button>
                </div>
            </div>

            {/* AI Voice Diagnostics */}
            <div className="p-6">
                <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 rounded-2xl p-4 mb-6">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                            <Zap className="text-purple-400" size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-white">AI Pre-Diagnostics</h3>
                            <p className="text-xs text-slate-300">Describe your problem</p>
                        </div>
                    </div>
                    <button
                        onClick={handleVoiceDiagnostics}
                        className={`w-full py-3 rounded-xl font-bold transition-all ${isVoiceActive
                            ? 'bg-red-500 animate-pulse'
                            : 'bg-purple-600 hover:bg-purple-500'
                            }`}
                    >
                        {isVoiceActive ? (
                            <span className="flex items-center justify-center gap-2">
                                <Mic size={20} /> Listening...
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-2">
                                <Mic size={20} /> Tap to Speak
                            </span>
                        )}
                    </button>
                </div>

                {/* Emergency Breakdown Services */}
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-4">⚡ Emergency Services</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {emergencyServices.map((service) => (
                            <motion.div
                                key={service.id}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleServiceSelect(service)}
                                className={`${service.color} rounded-2xl p-4 cursor-pointer shadow-lg relative overflow-hidden`}
                            >
                                <div className="relative z-10">
                                    <div className="mb-3">
                                        {service.icon}
                                    </div>
                                    <h3 className="font-bold text-white text-sm mb-1">{service.name}</h3>
                                    <p className="text-xs text-white/80 mb-2">{service.desc}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">
                                            ⏱ {service.eta}
                                        </span>
                                        <span className="text-lg font-bold">₹{service.price}</span>
                                    </div>
                                </div>
                                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Towing & Recovery */}
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-4">🚛 Towing & Recovery</h2>
                    <div className="space-y-3">
                        {towingServices.map((service) => (
                            <motion.div
                                key={service.id}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleServiceSelect(service)}
                                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 cursor-pointer hover:bg-white/10 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center`}>
                                        {service.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-white">{service.name}</h3>
                                        <p className="text-xs text-slate-400">{service.desc}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400">ETA</p>
                                        <p className="font-bold text-white">{service.eta}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-white">₹{service.price}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Support Services */}
                <div>
                    <h2 className="text-xl font-bold mb-4">🆘 Rider Support</h2>
                    <div className="space-y-3">
                        {supportServices.map((service) => (
                            <motion.div
                                key={service.id}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleServiceSelect(service)}
                                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 cursor-pointer hover:bg-white/10 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center`}>
                                        {service.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-white">{service.name}</h3>
                                        <p className="text-xs text-slate-400">{service.desc}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-white">{service.price}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Emergency Contact */}
                <div className="mt-6 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-2xl p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-300 mb-1">Need immediate help?</p>
                            <p className="font-bold text-white">Call Emergency Hotline</p>
                        </div>
                        <a
                            href="tel:1800-123-4567"
                            className="bg-red-600 hover:bg-red-500 px-6 py-3 rounded-xl font-bold flex items-center gap-2"
                        >
                            <Phone size={20} /> Call Now
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SOS;
