import React, { useState } from 'react';
import { Search, Shield, Star, Phone, MapPin, ToggleLeft, ToggleRight, TrendingUp } from 'lucide-react';
import GlassCard from '@mechconnect/shared/components/GlassCard';

const Partners = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Mock partner data
    const partners = [
        { id: 1, name: 'Rajesh Kumar', phone: '+91 98765 43210', location: 'Sector 29, Gurgaon', rating: 4.8, totalJobs: 156, status: 'online', specialty: 'ICE', earnings: 45000 },
        { id: 2, name: 'Vikram Singh', phone: '+91 98765 43211', location: 'Connaught Place, Delhi', rating: 4.9, totalJobs: 203, status: 'offline', specialty: 'EV', earnings: 62000 },
        { id: 3, name: 'Amit Sharma', phone: '+91 98765 43212', location: 'Sector 18, Noida', rating: 4.6, totalJobs: 98, status: 'online', specialty: 'Premium', earnings: 38000 },
        { id: 4, name: 'Suresh Patel', phone: '+91 98765 43213', location: 'Faridabad', rating: 4.7, totalJobs: 134, status: 'busy', specialty: 'ICE', earnings: 41000 },
    ];

    const filteredPartners = partners.filter(partner =>
        partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        partner.phone.includes(searchTerm) ||
        partner.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'online': return 'bg-green-500/20 text-green-500';
            case 'offline': return 'bg-slate-500/20 text-slate-400';
            case 'busy': return 'bg-orange-500/20 text-orange-500';
            default: return 'bg-slate-500/20 text-slate-400';
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white">Partner Management</h1>
                    <p className="text-slate-400 text-sm mt-1">{partners.length} registered mechanics</p>
                </div>
                <button className="bg-success text-white px-4 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors">
                    + Add Partner
                </button>
            </div>

            {/* Search */}
            <GlassCard className="mb-6">
                <div className="flex items-center gap-3">
                    <Search className="text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search partners by name, phone, or location..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-slate-500"
                    />
                </div>
            </GlassCard>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <GlassCard className="text-center">
                    <p className="text-slate-400 text-xs uppercase font-bold mb-1">Online Now</p>
                    <p className="text-3xl font-bold text-green-500">{partners.filter(p => p.status === 'online').length}</p>
                </GlassCard>
                <GlassCard className="text-center">
                    <p className="text-slate-400 text-xs uppercase font-bold mb-1">On Job</p>
                    <p className="text-3xl font-bold text-orange-500">{partners.filter(p => p.status === 'busy').length}</p>
                </GlassCard>
                <GlassCard className="text-center">
                    <p className="text-slate-400 text-xs uppercase font-bold mb-1">Avg Rating</p>
                    <p className="text-3xl font-bold text-yellow-500">
                        {(partners.reduce((sum, p) => sum + p.rating, 0) / partners.length).toFixed(1)}
                    </p>
                </GlassCard>
                <GlassCard className="text-center">
                    <p className="text-slate-400 text-xs uppercase font-bold mb-1">Total Earnings</p>
                    <p className="text-3xl font-bold text-blue-500">
                        ₹{(partners.reduce((sum, p) => sum + p.earnings, 0) / 1000).toFixed(0)}k
                    </p>
                </GlassCard>
            </div>

            {/* Partners Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPartners.map((partner) => (
                    <GlassCard key={partner.id} className="relative overflow-hidden">
                        {/* Status Indicator */}
                        <div className="absolute top-4 right-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(partner.status)}`}>
                                {partner.status}
                            </span>
                        </div>

                        {/* Profile */}
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                {partner.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-white text-lg">{partner.name}</h3>
                                <div className="flex items-center gap-1 mt-1">
                                    <Star size={14} className="text-yellow-500" fill="currentColor" />
                                    <span className="text-yellow-500 font-bold text-sm">{partner.rating}</span>
                                    <span className="text-slate-500 text-xs ml-1">({partner.totalJobs} jobs)</span>
                                </div>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-slate-300 text-sm">
                                <Phone size={14} className="text-slate-500" />
                                <span>{partner.phone}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-300 text-sm">
                                <MapPin size={14} className="text-slate-500" />
                                <span>{partner.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-300 text-sm">
                                <Shield size={14} className="text-slate-500" />
                                <span className="font-bold">{partner.specialty}</span>
                            </div>
                        </div>

                        {/* Earnings */}
                        <div className="bg-white/5 rounded-xl p-3 mb-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-slate-400 uppercase font-bold">This Month</p>
                                    <p className="text-xl font-bold text-white">₹{partner.earnings.toLocaleString()}</p>
                                </div>
                                <TrendingUp className="text-green-500" size={24} />
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                            <button className="flex-1 py-2 bg-primary/20 text-primary rounded-lg font-bold text-sm hover:bg-primary/30 transition-colors">
                                View Profile
                            </button>
                            <button className="flex-1 py-2 bg-white/5 text-white rounded-lg font-bold text-sm hover:bg-white/10 transition-colors">
                                Assign Job
                            </button>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
};

export default Partners;
