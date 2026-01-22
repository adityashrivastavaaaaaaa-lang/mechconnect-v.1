import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Phone, Zap } from 'lucide-react';

const PartnerCard = ({ partner, onClick }) => {
    const statusColors = {
        online: 'bg-green-500',
        offline: 'bg-gray-400',
        busy: 'bg-yellow-500',
    };

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="bg-white border border-gray-200 rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all"
        >
            {/* Header */}
            <div className="flex items-start gap-4 mb-4">
                {/* Avatar */}
                <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                        {partner.name.charAt(0)}
                    </div>
                    <div className={`absolute bottom-0 right-0 w-4 h-4 ${statusColors[partner.status]} border-2 border-white rounded-full`} />
                </div>

                {/* Info */}
                <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">{partner.name}</h3>
                    <div className="flex items-center gap-1 mb-1">
                        <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-bold text-gray-700">{partner.rating}</span>
                        <span className="text-xs text-gray-500">({partner.totalJobs} jobs)</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <MapPin size={12} />
                        <span>{partner.city}</span>
                    </div>
                </div>

                {/* Status Badge */}
                <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${partner.status === 'online'
                        ? 'bg-green-100 text-green-700'
                        : partner.status === 'busy'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                    }`}>
                    {partner.status}
                </span>
            </div>

            {/* Services */}
            <div className="mb-3">
                <p className="text-xs text-gray-500 uppercase font-bold mb-2">Services</p>
                <div className="flex flex-wrap gap-2">
                    {partner.services.map((service, index) => (
                        <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg flex items-center gap-1"
                        >
                            {service.includes('EV') && <Zap size={10} className="text-primary" />}
                            {service}
                        </span>
                    ))}
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Today</p>
                    <p className="text-sm font-bold text-gray-900">{partner.todayJobs} jobs</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Earnings</p>
                    <p className="text-sm font-bold text-green-600">₹{partner.earnings}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Contact</p>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            window.location.href = `tel:${partner.phone}`;
                        }}
                        className="text-primary hover:text-blue-600"
                    >
                        <Phone size={16} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default PartnerCard;
