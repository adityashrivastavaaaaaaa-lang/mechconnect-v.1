import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, MapPin, Zap, Wrench, Battery, Fuel, AlertCircle, Star, Bell, Calendar, Bluetooth, Users } from 'lucide-react';
import ServiceGrid from './ServiceGrid';
import SOSButton from '@mechconnect/shared/components/SOSButton';

const Home = () => {
    const navigate = useNavigate();
    const [showReminder, setShowReminder] = useState(true);

    const user = {
        name: 'Aditya',
        vehicle: 'Ather 450X',
        status: 'All Good',
        wallet: 1250,
        nextService: '15 days',
        mileage: 2450,
    };

    const quickActions = [
        { icon: <MapPin />, label: 'Tow', color: 'bg-red-50 text-red-600' },
        { icon: <Battery />, label: 'Jump', color: 'bg-yellow-50 text-yellow-600' },
        { icon: <Fuel />, label: 'Fuel', color: 'bg-blue-50 text-blue-600' },
        { icon: <Wrench />, label: 'Flat', color: 'bg-orange-50 text-orange-600' },
    ];

    const features = [
        { icon: <Star />, title: 'AI Diagnostics', desc: 'Voice-based problem detection', color: 'text-purple-600' },
        { icon: <Shield />, title: '7-Day Warranty', desc: 'On all services', color: 'text-green-600' },
        { icon: <MapPin />, title: 'Live Tracking', desc: 'Real-time mechanic location', color: 'text-blue-600' },
    ];

    return (
        <div className="pb-24 bg-slate-50">
            {/* Header */}
            <header className="p-6 bg-gradient-to-br from-primary to-blue-600 text-white rounded-b-3xl shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <p className="text-blue-100 text-sm font-bold uppercase">Good Evening</p>
                            <h1 className="text-3xl font-bold">{user.name}</h1>
                        </div>
                        <div
                            onClick={() => navigate('/profile')}
                            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md border border-white/10 cursor-pointer hover:bg-white/30 transition-colors"
                        >
                            <span className="font-bold">AS</span>
                        </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-500/20 rounded-lg">
                                <Shield className="text-green-300" size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-blue-100 font-bold uppercase">Vehicle Status</p>
                                <p className="font-bold">{user.vehicle} • {user.status}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-blue-100 font-bold uppercase">Wallet</p>
                            <p className="font-bold">₹{user.wallet}</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Service Reminder */}
            {showReminder && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mx-6 -mt-4 relative z-20"
                >
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 shadow-lg flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                            <Bell className="text-white" size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-white font-bold text-sm">Service Due in {user.nextService}</p>
                            <p className="text-white/80 text-xs">{user.mileage} km • Book now for 10% off</p>
                        </div>
                        <button
                            onClick={() => setShowReminder(false)}
                            className="text-white/60 hover:text-white"
                        >
                            ✕
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Quick Actions */}
            <div className="p-6">
                <h3 className="text-slate-800 font-bold text-lg mb-4">Quick Assistance</h3>
                <div className="grid grid-cols-4 gap-4">
                    {quickActions.map((item, i) => (
                        <motion.button
                            key={i}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/sos', { state: { filter: item.label.toLowerCase() } })}
                            className="flex flex-col items-center gap-2"
                        >
                            <div className={`w-14 h-14 ${item.color} rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center font-bold`}>
                                {item.icon}
                            </div>
                            <span className="text-xs font-bold text-slate-500">{item.label}</span>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Rider Features */}
            <div className="px-6 mb-6">
                <h3 className="text-slate-800 font-bold text-lg mb-4">Rider Hive</h3>
                <div className="grid grid-cols-2 gap-4">
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/bluetooth')}
                        className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-2xl text-white shadow-lg shadow-indigo-500/20 relative overflow-hidden"
                    >
                        <div className="relative z-10">
                            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3 backdrop-blur-sm">
                                <Bluetooth size={20} />
                            </div>
                            <h4 className="font-bold text-lg leading-tight mb-1">Connect Ride</h4>
                            <p className="text-xs opacity-80">Sync helmet & bike</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
                    </motion.button>

                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/community')}
                        className="bg-white p-4 rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 relative overflow-hidden"
                    >
                        <div className="relative z-10">
                            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center mb-3 text-orange-500">
                                <Users size={20} />
                            </div>
                            <h4 className="font-bold text-slate-800 text-lg leading-tight mb-1">Rider Club</h4>
                            <p className="text-xs text-slate-500">Join 50k+ riders</p>
                        </div>
                    </motion.button>
                </div>
            </div>

            {/* Service Booking */}
            <div className="px-6 pb-6">
                <h3 className="text-slate-800 font-bold text-lg mb-4">Book Service</h3>
                <ServiceGrid />
            </div>

            {/* Features */}
            <div className="px-6 pb-6">
                <h3 className="text-slate-800 font-bold text-lg mb-4">Why Choose Us</h3>
                <div className="space-y-3">
                    {features.map((feature, i) => (
                        <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
                            <div className={`w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center ${feature.color}`}>
                                {feature.icon}
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800">{feature.title}</h4>
                                <p className="text-xs text-slate-500">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* SOS Button */}
            <SOSButton onClick={() => navigate('/sos')} />
        </div>
    );
};

export default Home;
