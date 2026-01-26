import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Calendar } from 'lucide-react';

const JobCard = ({ job, onClick }) => {
    const statusColors = {
        pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        'in-progress': 'bg-blue-100 text-blue-700 border-blue-200',
        completed: 'bg-green-100 text-green-700 border-green-200',
        cancelled: 'bg-red-100 text-red-700 border-red-200',
    };

    const statusLabels = {
        pending: 'Pending',
        'in-progress': 'In Progress',
        completed: 'Completed',
        cancelled: 'Cancelled',
    };

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="bg-white border border-gray-200 rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h3 className="font-bold text-gray-900 mb-1">{job.serviceName}</h3>
                    <p className="text-xs text-gray-500">#{job.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColors[job.status]}`}>
                    {statusLabels[job.status]}
                </span>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={14} className="text-gray-400" />
                    <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={14} className="text-gray-400" />
                    <span>{job.date}</span>
                </div>
                {job.eta && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock size={14} className="text-gray-400" />
                        <span>ETA: {job.eta}</span>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Amount</p>
                    <p className="text-lg font-bold text-green-600">₹{job.amount}</p>
                </div>
                {job.partnerName && (
                    <div className="text-right">
                        <p className="text-xs text-gray-500 uppercase font-bold mb-1">Partner</p>
                        <p className="text-sm font-bold text-gray-900">{job.partnerName}</p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default JobCard;
