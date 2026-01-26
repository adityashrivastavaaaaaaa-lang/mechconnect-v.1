import React from 'react';
import { TrendingUp, Users, Briefcase, IndianRupee, MapPin, Clock, Star } from 'lucide-react';
import GlassCard from '@mechconnect/shared/components/GlassCard';

const Analytics = () => {
    // Mock analytics data
    const stats = {
        totalRevenue: 450000,
        totalJobs: 1250,
        avgJobValue: 360,
        customerSatisfaction: 4.7,
        peakHours: '6 PM - 9 PM',
        topLocation: 'Gurgaon',
    };

    const monthlyData = [
        { month: 'Jan', revenue: 35000, jobs: 120 },
        { month: 'Feb', revenue: 42000, jobs: 145 },
        { month: 'Mar', revenue: 38000, jobs: 132 },
        { month: 'Apr', revenue: 45000, jobs: 156 },
        { month: 'May', revenue: 52000, jobs: 178 },
        { month: 'Jun', revenue: 48000, jobs: 165 },
    ];

    const topServices = [
        { name: 'General Service', count: 450, revenue: 449550 },
        { name: 'EV Health Check', count: 320, revenue: 159680 },
        { name: 'Road Trip Ready', count: 180, revenue: 269820 },
        { name: 'Towing', count: 150, revenue: 75000 },
    ];

    const topPartners = [
        { name: 'Rajesh Kumar', jobs: 203, rating: 4.9, earnings: 62000 },
        { name: 'Vikram Singh', jobs: 189, rating: 4.8, earnings: 58000 },
        { name: 'Amit Sharma', jobs: 156, rating: 4.7, earnings: 48000 },
    ];

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white">Performance Analytics</h1>
                    <p className="text-slate-400 text-sm mt-1">Business insights & trends</p>
                </div>
                <select className="bg-white/10 text-white px-4 py-2 rounded-xl border border-white/20 font-bold cursor-pointer">
                    <option className="bg-slate-800">Last 30 Days</option>
                    <option className="bg-slate-800">Last 90 Days</option>
                    <option className="bg-slate-800">This Year</option>
                </select>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <GlassCard>
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                            <IndianRupee className="text-green-500" size={20} />
                        </div>
                        <span className="text-green-500 text-sm font-bold flex items-center gap-1">
                            <TrendingUp size={14} /> +12%
                        </span>
                    </div>
                    <p className="text-slate-400 text-xs uppercase font-bold">Total Revenue</p>
                    <p className="text-3xl font-bold text-white">₹{(stats.totalRevenue / 1000).toFixed(0)}k</p>
                </GlassCard>

                <GlassCard>
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                            <Briefcase className="text-blue-500" size={20} />
                        </div>
                        <span className="text-blue-500 text-sm font-bold flex items-center gap-1">
                            <TrendingUp size={14} /> +8%
                        </span>
                    </div>
                    <p className="text-slate-400 text-xs uppercase font-bold">Total Jobs</p>
                    <p className="text-3xl font-bold text-white">{stats.totalJobs}</p>
                </GlassCard>

                <GlassCard>
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                            <IndianRupee className="text-purple-500" size={20} />
                        </div>
                        <span className="text-purple-500 text-sm font-bold flex items-center gap-1">
                            <TrendingUp size={14} /> +5%
                        </span>
                    </div>
                    <p className="text-slate-400 text-xs uppercase font-bold">Avg Job Value</p>
                    <p className="text-3xl font-bold text-white">₹{stats.avgJobValue}</p>
                </GlassCard>

                <GlassCard>
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                            <Star className="text-yellow-500" size={20} fill="currentColor" />
                        </div>
                        <span className="text-yellow-500 text-sm font-bold">Excellent</span>
                    </div>
                    <p className="text-slate-400 text-xs uppercase font-bold">Satisfaction</p>
                    <p className="text-3xl font-bold text-white">{stats.customerSatisfaction}/5</p>
                </GlassCard>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Revenue Trend */}
                <GlassCard>
                    <h3 className="text-xl font-bold text-white mb-4">Revenue Trend</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {monthlyData.map((data, index) => (
                            <div key={index} className="flex-1 flex flex-col items-center gap-2">
                                <div className="w-full bg-gradient-to-t from-primary to-blue-400 rounded-t-lg"
                                    style={{ height: `${(data.revenue / 52000) * 100}%` }}>
                                </div>
                                <span className="text-xs text-slate-400 font-bold">{data.month}</span>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* Top Services */}
                <GlassCard>
                    <h3 className="text-xl font-bold text-white mb-4">Top Services</h3>
                    <div className="space-y-3">
                        {topServices.map((service, index) => (
                            <div key={index} className="bg-white/5 rounded-xl p-3">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-bold text-white">{service.name}</span>
                                    <span className="text-primary font-bold">₹{(service.revenue / 1000).toFixed(0)}k</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-400">{service.count} bookings</span>
                                    <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary rounded-full"
                                            style={{ width: `${(service.count / 450) * 100}%` }}>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Partners */}
                <GlassCard>
                    <h3 className="text-xl font-bold text-white mb-4">Top Performing Partners</h3>
                    <div className="space-y-3">
                        {topPartners.map((partner, index) => (
                            <div key={index} className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                                    {index + 1}
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-white">{partner.name}</p>
                                    <div className="flex items-center gap-3 text-xs text-slate-400">
                                        <span>{partner.jobs} jobs</span>
                                        <span className="flex items-center gap-1">
                                            <Star size={12} className="text-yellow-500" fill="currentColor" />
                                            {partner.rating}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold text-success">₹{(partner.earnings / 1000).toFixed(0)}k</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* Quick Insights */}
                <GlassCard>
                    <h3 className="text-xl font-bold text-white mb-4">Quick Insights</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                                <Clock className="text-orange-500" size={20} />
                            </div>
                            <div>
                                <p className="text-slate-400 text-xs uppercase font-bold">Peak Hours</p>
                                <p className="font-bold text-white">{stats.peakHours}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                                <MapPin className="text-cyan-500" size={20} />
                            </div>
                            <div>
                                <p className="text-slate-400 text-xs uppercase font-bold">Top Location</p>
                                <p className="font-bold text-white">{stats.topLocation}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                                <Users className="text-green-500" size={20} />
                            </div>
                            <div>
                                <p className="text-slate-400 text-xs uppercase font-bold">Repeat Customers</p>
                                <p className="font-bold text-white">68%</p>
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Analytics;
