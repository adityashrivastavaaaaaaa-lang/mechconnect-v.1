import React, { useState } from 'react';
import { Search, Filter, UserCheck, UserX, Phone, Mail, MapPin, MoreVertical } from 'lucide-react';
import GlassCard from '../../../shared/components/GlassCard';

const Users = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    // Mock user data
    const users = [
        { id: 1, name: 'Aditya Shrivastava', phone: '+91 98765 43210', email: 'aditya@example.com', location: 'Gurgaon', status: 'active', totalJobs: 12, joined: '2025-12-15' },
        { id: 2, name: 'Rahul Kumar', phone: '+91 98765 43211', email: 'rahul@example.com', location: 'Delhi', status: 'active', totalJobs: 8, joined: '2026-01-05' },
        { id: 3, name: 'Priya Sharma', phone: '+91 98765 43212', email: 'priya@example.com', location: 'Noida', status: 'inactive', totalJobs: 3, joined: '2025-11-20' },
        { id: 4, name: 'Amit Singh', phone: '+91 98765 43213', email: 'amit@example.com', location: 'Faridabad', status: 'active', totalJobs: 15, joined: '2025-10-10' },
    ];

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.phone.includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'all' || user.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white">Customer Management</h1>
                    <p className="text-slate-400 text-sm mt-1">{users.length} total customers</p>
                </div>
                <button className="bg-primary text-white px-4 py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors">
                    Export Data
                </button>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <GlassCard className="col-span-2">
                    <div className="flex items-center gap-3">
                        <Search className="text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name, phone, or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-slate-500"
                        />
                    </div>
                </GlassCard>

                <GlassCard>
                    <div className="flex items-center gap-3">
                        <Filter className="text-slate-400" size={20} />
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="flex-1 bg-transparent border-none outline-none text-white cursor-pointer"
                        >
                            <option value="all" className="bg-slate-800">All Status</option>
                            <option value="active" className="bg-slate-800">Active</option>
                            <option value="inactive" className="bg-slate-800">Inactive</option>
                        </select>
                    </div>
                </GlassCard>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <GlassCard className="text-center">
                    <p className="text-slate-400 text-xs uppercase font-bold mb-1">Active Users</p>
                    <p className="text-3xl font-bold text-green-500">{users.filter(u => u.status === 'active').length}</p>
                </GlassCard>
                <GlassCard className="text-center">
                    <p className="text-slate-400 text-xs uppercase font-bold mb-1">Inactive Users</p>
                    <p className="text-3xl font-bold text-orange-500">{users.filter(u => u.status === 'inactive').length}</p>
                </GlassCard>
                <GlassCard className="text-center">
                    <p className="text-slate-400 text-xs uppercase font-bold mb-1">Total Jobs</p>
                    <p className="text-3xl font-bold text-blue-500">{users.reduce((sum, u) => sum + u.totalJobs, 0)}</p>
                </GlassCard>
                <GlassCard className="text-center">
                    <p className="text-slate-400 text-xs uppercase font-bold mb-1">New This Month</p>
                    <p className="text-3xl font-bold text-purple-500">2</p>
                </GlassCard>
            </div>

            {/* Users Table */}
            <GlassCard className="p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Customer</th>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Contact</th>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Location</th>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Jobs</th>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Status</th>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Joined</th>
                                <th className="text-right p-4 text-slate-400 font-bold text-xs uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-white">{user.name}</p>
                                                <p className="text-xs text-slate-400">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2 text-slate-300">
                                            <Phone size={14} className="text-slate-500" />
                                            <span className="text-sm">{user.phone}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2 text-slate-300">
                                            <MapPin size={14} className="text-slate-500" />
                                            <span className="text-sm">{user.location}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="text-white font-bold">{user.totalJobs}</span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${user.status === 'active'
                                                ? 'bg-green-500/20 text-green-500'
                                                : 'bg-orange-500/20 text-orange-500'
                                            }`}>
                                            {user.status === 'active' ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-slate-400 text-sm">
                                        {new Date(user.joined).toLocaleDateString()}
                                    </td>
                                    <td className="p-4 text-right">
                                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                            <MoreVertical size={18} className="text-slate-400" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </GlassCard>
        </div>
    );
};

export default Users;
