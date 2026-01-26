import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Wrench, Zap, Shield, Droplet, Battery, Wind, Gauge,
    Sparkles, Truck, Star, AlertCircle, Settings, ChevronRight
} from 'lucide-react';
import BottomSheet from '@mechconnect/shared/components/BottomSheet';

const ServiceGrid = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('packages');

    // Service Categories
    const categories = [
        { id: 'packages', name: 'Packages', icon: <Shield /> },
        { id: 'repairs', name: 'Repairs', icon: <Wrench /> },
        { id: 'specialized', name: 'Specialized', icon: <Star /> },
    ];

    // 1. Maintenance Packages
    const packages = [
        {
            id: 1,
            name: 'General Service',
            icon: <Wrench />,
            price: 999,
            time: '45 min',
            color: 'bg-blue-50 text-blue-600',
            includes: ['Engine oil change', 'Air filter cleaning', 'Chain lubrication', 'Brake adjustment'],
            warranty: '7 days',
            popular: true
        },
        {
            id: 2,
            name: 'Periodic Maintenance',
            icon: <Settings />,
            price: 1499,
            time: '90 min',
            color: 'bg-purple-50 text-purple-600',
            includes: ['24-point inspection', 'Spark plug replacement', 'Battery testing', 'All General Service items'],
            warranty: '10 days'
        },
        {
            id: 3,
            name: 'Premium/Superbike',
            icon: <Sparkles />,
            price: 2499,
            time: '120 min',
            color: 'bg-orange-50 text-orange-600',
            includes: ['Premium oils', 'Expert technician', 'Performance tuning', 'Complete diagnostics'],
            warranty: '15 days',
            badge: 'Premium'
        },
        {
            id: 4,
            name: 'EV Specialized',
            icon: <Zap />,
            price: 799,
            time: '60 min',
            color: 'bg-green-50 text-green-600',
            includes: ['Battery health check', 'Motor diagnostics', 'Software update', 'Charging system test'],
            warranty: '10 days',
            badge: 'EV Only'
        },
    ];

    // 2. Specific Repairs (A la Carte)
    const repairs = [
        { id: 11, name: 'Brake Pad Replacement', icon: <AlertCircle />, price: 599, time: '30 min', color: 'bg-red-50 text-red-600' },
        { id: 12, name: 'Clutch Cable Adjustment', icon: <Settings />, price: 299, time: '20 min', color: 'bg-slate-50 text-slate-600' },
        { id: 13, name: 'Battery Jump Start', icon: <Battery />, price: 199, time: '15 min', color: 'bg-yellow-50 text-yellow-600' },
        { id: 14, name: 'Electrical System Check', icon: <Zap />, price: 499, time: '40 min', color: 'bg-blue-50 text-blue-600' },
        { id: 15, name: 'Puncture Repair', icon: <AlertCircle />, price: 149, time: '20 min', color: 'bg-orange-50 text-orange-600' },
        { id: 16, name: 'Tire Replacement', icon: <Gauge />, price: 1299, time: '30 min', color: 'bg-purple-50 text-purple-600' },
        { id: 17, name: 'Oil Filter Change', icon: <Droplet />, price: 399, time: '25 min', color: 'bg-cyan-50 text-cyan-600' },
        { id: 18, name: 'Carburetor Cleaning', icon: <Wind />, price: 699, time: '50 min', color: 'bg-green-50 text-green-600' },
    ];

    // 3. Specialized Services
    const specialized = [
        { id: 21, name: 'Doorstep Wash & Polish', icon: <Sparkles />, price: 299, time: '30 min', color: 'bg-blue-50 text-blue-600' },
        { id: 22, name: 'Pre-Purchase Inspection', icon: <Shield />, price: 599, time: '45 min', color: 'bg-purple-50 text-purple-600', badge: 'Recommended' },
        { id: 23, name: '24/7 Roadside Assistance', icon: <Truck />, price: 499, time: '15 min ETA', color: 'bg-red-50 text-red-600', badge: 'Emergency' },
        { id: 24, name: 'Accessories Fitting', icon: <Star />, price: 199, time: '20 min', color: 'bg-orange-50 text-orange-600' },
    ];

    const getServices = () => {
        switch (selectedCategory) {
            case 'packages': return packages;
            case 'repairs': return repairs;
            case 'specialized': return specialized;
            default: return packages;
        }
    };

    const handleServiceSelect = (service) => {
        // Remove non-serializable properties (icon is a React element)
        const { icon, ...serializableService } = service;
        navigate('/booking/confirm', { state: { service: serializableService } });
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
            >
                <Wrench size={20} /> Book Service
            </button>

            <BottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)} title="Select Service" height="85vh">
                {/* Category Tabs */}
                <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-3 flex gap-2 overflow-x-auto">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${selectedCategory === cat.id
                                ? 'bg-primary text-white shadow-lg'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Services Grid */}
                <div className="p-6">
                    {selectedCategory === 'packages' ? (
                        // Package Cards (Detailed)
                        <div className="space-y-4">
                            {getServices().map((service) => (
                                <motion.div
                                    key={service.id}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleServiceSelect(service)}
                                    className="bg-white border-2 border-slate-100 rounded-2xl p-4 cursor-pointer hover:border-primary transition-all relative overflow-hidden"
                                >
                                    {service.popular && (
                                        <div className="absolute top-0 right-0 bg-success text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                                            POPULAR
                                        </div>
                                    )}
                                    {service.badge && (
                                        <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                                            {service.badge}
                                        </div>
                                    )}

                                    <div className="flex items-start gap-4 mb-3">
                                        <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                                            {service.icon}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-slate-800 text-lg mb-1">{service.name}</h3>
                                            <div className="flex items-center gap-3 text-xs text-slate-500">
                                                <span>⏱ {service.time}</span>
                                                <span>•</span>
                                                <span>🛡️ {service.warranty} warranty</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-primary">₹{service.price}</p>
                                        </div>
                                    </div>

                                    {/* Includes */}
                                    <div className="bg-slate-50 rounded-xl p-3">
                                        <p className="text-xs font-bold text-slate-600 uppercase mb-2">Includes:</p>
                                        <ul className="space-y-1">
                                            {service.includes.map((item, idx) => (
                                                <li key={idx} className="text-xs text-slate-600 flex items-center gap-2">
                                                    <span className="w-1 h-1 bg-primary rounded-full"></span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        // Repair/Specialized Grid (Compact)
                        <div className="grid grid-cols-2 gap-3">
                            {getServices().map((service) => (
                                <motion.div
                                    key={service.id}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleServiceSelect(service)}
                                    className="bg-white border-2 border-slate-100 rounded-2xl p-4 cursor-pointer hover:border-primary transition-all relative"
                                >
                                    {service.badge && (
                                        <div className="absolute top-2 right-2 bg-danger text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                            {service.badge}
                                        </div>
                                    )}
                                    <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-3`}>
                                        {service.icon}
                                    </div>
                                    <h3 className="font-bold text-slate-800 text-sm mb-1 leading-tight">{service.name}</h3>
                                    <p className="text-xs text-slate-500 mb-2">⏱ {service.time}</p>
                                    <p className="text-lg font-bold text-primary">₹{service.price}</p>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </BottomSheet>
        </>
    );
};

export default ServiceGrid;
