import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, IndianRupee, Briefcase, Clock, Star } from 'lucide-react';

const Earnings = () => {
    const navigate = useNavigate();

    const earningsData = {
        today: {
            amount: 1250,
            jobs: 4,
            hours: 6.5,
        },
        week: {
            amount: 6480,
            jobs: 18,
            change: '+12%',
        },
        month: {
            amount: 24350,
            jobs: 67,
            avgRating: 4.8,
        },
    };

    const recentJobs = [
        { id: 1, service: 'Flat Tyre', amount: 280, time: '2:30 PM', rating: 5 },
        { id: 2, service: 'Battery Jump', amount: 350, time: '12:15 PM', rating: 5 },
        { id: 3, service: 'General Service', amount: 420, time: '10:00 AM', rating: 4 },
        { id: 4, service: 'Brake Repair', amount: 200, time: '8:45 AM', rating: 5 },
    ];

    return (
        <div className="min-h-screen bg-navy-900 text-white pb-24">
            {/* Header */}
            <div className="bg-navy-800 border-b border-navy-700 p-6">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="text-text-secondary hover:text-white mb-4"
                >
                    ← Back
                </button>
                <h1 className="text-2xl font-bold">Earnings</h1>
                <p className="text-text-secondary text-sm">Track your income and performance</p>
            </div>

            {/* Today's Earnings */}
            <div className="p-6">
                <div className="bg-gradient-to-br from-success/20 to-emerald-600/20 border-2 border-success/30 rounded-2xl p-6 mb-6">
                    <p className="text-sm text-success font-bold uppercase mb-2">Today's Earnings</p>
                    <p className="text-5xl font-bold text-white mb-4">₹{earningsData.today.amount}</p>
                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Jobs</p>
                            <p className="text-xl font-bold text-white">{earningsData.today.jobs}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Hours</p>
                            <p className="text-xl font-bold text-white">{earningsData.today.hours}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Avg/Job</p>
                            <p className="text-xl font-bold text-white">₹{Math.round(earningsData.today.amount / earningsData.today.jobs)}</p>
                        </div>
                    </div>
                </div>

                {/* Week & Month Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-navy-800 border border-navy-700 rounded-2xl p-4">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-2">This Week</p>
                        <p className="text-3xl font-bold text-white mb-1">₹{earningsData.week.amount}</p>
                        <div className="flex items-center gap-1">
                            <TrendingUp size={14} className="text-success" />
                            <span className="text-sm text-success font-bold">{earningsData.week.change}</span>
                        </div>
                        <p className="text-xs text-text-secondary mt-2">{earningsData.week.jobs} jobs completed</p>
                    </div>
                    <div className="bg-navy-800 border border-navy-700 rounded-2xl p-4">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-2">This Month</p>
                        <p className="text-3xl font-bold text-white mb-1">₹{earningsData.month.amount}</p>
                        <div className="flex items-center gap-1">
                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                            <span className="text-sm text-white font-bold">{earningsData.month.avgRating}</span>
                        </div>
                        <p className="text-xs text-text-secondary mt-2">{earningsData.month.jobs} jobs completed</p>
                    </div>
                </div>

                {/* Recent Jobs */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
                    <h3 className="font-bold text-white mb-4">Today's Jobs</h3>
                    <div className="space-y-3">
                        {recentJobs.map((job) => (
                            <div key={job.id} className="flex items-center justify-between p-3 bg-navy-900 rounded-lg border border-navy-700">
                                <div>
                                    <p className="font-bold text-white mb-1">{job.service}</p>
                                    <p className="text-xs text-text-secondary">{job.time}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-success mb-1">₹{job.amount}</p>
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={i < job.rating ? 'text-yellow-400' : 'text-gray-600'}>
                                                ⭐
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Earnings;
