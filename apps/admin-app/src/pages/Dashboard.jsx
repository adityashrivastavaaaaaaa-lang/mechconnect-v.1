import React, { useEffect, useState } from 'react';
import axios from 'axios';
import GlassCard from '@mechconnect/shared/components/GlassCard';
import { IndianRupee, Activity, Users, AlertTriangle } from 'lucide-react';
import { API_URL } from '@mechconnect/shared/config';

const Dashboard = () => {
    const [stats, setStats] = useState({
        userCount: 0,
        jobCount: 0,
        totalRevenue: 0,
        activeJobs: 0,
        lowStockCount: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Mocking response for now as backend might be empty
                // const res = await axios.get(`${API_URL}/api/admin/stats`);
                // setStats(res.data);

                // Simulated Data for Demo
                setStats({
                    userCount: 1250,
                    jobCount: 450,
                    totalRevenue: 125000,
                    activeJobs: 12,
                    lowStockCount: 3
                });
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { title: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: <IndianRupee className="text-green-500" />, color: 'border-l-4 border-l-green-500' },
        { title: 'Active Jobs', value: stats.activeJobs, icon: <Activity className="text-blue-500" />, color: 'border-l-4 border-l-blue-500' },
        { title: 'Total Users', value: stats.userCount, icon: <Users className="text-purple-500" />, color: 'border-l-4 border-l-purple-500' },
        { title: 'Low Inventory', value: stats.lowStockCount, icon: <AlertTriangle className="text-red-500" />, color: 'border-l-4 border-l-red-500' },
    ];

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-white mb-6">Command Center Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {cards.map((card, index) => (
                    <GlassCard key={index} className={`flex items-center justify-between ${card.color}`}>
                        <div>
                            <p className="text-slate-400 text-sm font-bold uppercase">{card.title}</p>
                            <h2 className="text-3xl font-bold text-white mt-1">{card.value}</h2>
                        </div>
                        <div className="p-3 bg-white/5 rounded-full">
                            {card.icon}
                        </div>
                    </GlassCard>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <GlassCard className="min-h-[300px]">
                    <h3 className="text-xl font-bold text-white mb-4">Live Activity Feed</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex items-center gap-4 border-b border-white/10 pb-2">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <div>
                                    <p className="text-white font-bold text-sm">New SOS Request: Flat Tyre</p>
                                    <p className="text-slate-500 text-xs">2 mins ago • Sector 29, Gurgaon</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                <GlassCard className="min-h-[300px]">
                    <h3 className="text-xl font-bold text-white mb-4">Revenue Trend</h3>
                    <div className="flex items-center justify-center h-full pb-10">
                        <p className="text-slate-500 italic">Chart Component Placeholder</p>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Dashboard;
