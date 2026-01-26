import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Zap, MapPin, Clock } from 'lucide-react';
import GlassCard from '@mechconnect/shared/components/GlassCard';

const PricingLive = () => {
    const [zones, setZones] = useState([
        { id: 1, name: 'Gurgaon - Sector 29', basePrice: 150, surgeMultiplier: 1.0, demand: 'normal', activeJobs: 3 },
        { id: 2, name: 'Delhi - Connaught Place', basePrice: 180, surgeMultiplier: 1.5, demand: 'high', activeJobs: 12 },
        { id: 3, name: 'Noida - Sector 18', basePrice: 140, surgeMultiplier: 1.2, demand: 'medium', activeJobs: 7 },
        { id: 4, name: 'Faridabad', basePrice: 130, surgeMultiplier: 1.0, demand: 'low', activeJobs: 2 },
    ]);

    const [services, setServices] = useState([
        { id: 1, name: 'General Service', basePrice: 999, modifier: 1.0 },
        { id: 2, name: 'EV Health Check', basePrice: 499, modifier: 1.0 },
        { id: 3, name: 'Road Trip Ready', basePrice: 1499, modifier: 1.0 },
        { id: 4, name: 'Towing (per km)', basePrice: 50, modifier: 1.0 },
    ]);

    const updateSurge = (zoneId, newMultiplier) => {
        setZones(zones.map(zone =>
            zone.id === zoneId ? { ...zone, surgeMultiplier: newMultiplier } : zone
        ));
    };

    const getDemandColor = (demand) => {
        switch (demand) {
            case 'high': return 'text-red-500 bg-red-500/20';
            case 'medium': return 'text-orange-500 bg-orange-500/20';
            case 'low': return 'text-green-500 bg-green-500/20';
            default: return 'text-blue-500 bg-blue-500/20';
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white">Real-Time Pricing Engine</h1>
                    <p className="text-slate-400 text-sm mt-1">Dynamic pricing based on demand & location</p>
                </div>
                <div className="flex items-center gap-2 bg-green-500/20 text-green-500 px-4 py-2 rounded-xl">
                    <Zap size={16} fill="currentColor" />
                    <span className="font-bold text-sm">Live Updates Active</span>
                </div>
            </div>

            {/* Zone-Based Pricing */}
            <div className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">Zone-Based Surge Pricing</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {zones.map((zone) => (
                        <GlassCard key={zone.id}>
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <MapPin size={16} className="text-primary" />
                                        <h3 className="font-bold text-white">{zone.name}</h3>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getDemandColor(zone.demand)}`}>
                                        {zone.demand.toUpperCase()} DEMAND
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-400 uppercase font-bold">Active Jobs</p>
                                    <p className="text-2xl font-bold text-white">{zone.activeJobs}</p>
                                </div>
                            </div>

                            <div className="bg-white/5 rounded-xl p-4 mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-slate-400 text-sm">Base Price (per km)</span>
                                    <span className="text-white font-bold">₹{zone.basePrice}</span>
                                </div>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-slate-400 text-sm">Surge Multiplier</span>
                                    <span className="text-2xl font-bold text-primary">{zone.surgeMultiplier}x</span>
                                </div>
                                <div className="h-px bg-white/10 mb-3"></div>
                                <div className="flex items-center justify-between">
                                    <span className="text-white font-bold">Current Price</span>
                                    <span className="text-2xl font-bold text-success">
                                        ₹{(zone.basePrice * zone.surgeMultiplier).toFixed(0)}
                                    </span>
                                </div>
                            </div>

                            {/* Surge Control */}
                            <div className="space-y-2">
                                <label className="text-xs text-slate-400 uppercase font-bold">Adjust Surge</label>
                                <input
                                    type="range"
                                    min="1.0"
                                    max="3.0"
                                    step="0.1"
                                    value={zone.surgeMultiplier}
                                    onChange={(e) => updateSurge(zone.id, parseFloat(e.target.value))}
                                    className="w-full accent-primary"
                                />
                                <div className="flex justify-between text-xs text-slate-500">
                                    <span>1.0x</span>
                                    <span>2.0x</span>
                                    <span>3.0x</span>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>

            {/* Service Pricing */}
            <div>
                <h2 className="text-xl font-bold text-white mb-4">Service Base Rates</h2>
                <GlassCard className="p-0 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Service</th>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Base Price</th>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Modifier</th>
                                <th className="text-left p-4 text-slate-400 font-bold text-xs uppercase">Current Price</th>
                                <th className="text-right p-4 text-slate-400 font-bold text-xs uppercase">Trend</th>
                            </tr>
                        </thead>
                        <tbody>
                            {services.map((service) => (
                                <tr key={service.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-4">
                                        <span className="font-bold text-white">{service.name}</span>
                                    </td>
                                    <td className="p-4">
                                        <span className="text-slate-300">₹{service.basePrice}</span>
                                    </td>
                                    <td className="p-4">
                                        <span className="text-primary font-bold">{service.modifier}x</span>
                                    </td>
                                    <td className="p-4">
                                        <span className="text-xl font-bold text-success">
                                            ₹{(service.basePrice * service.modifier).toFixed(0)}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-1 text-green-500">
                                            <TrendingUp size={16} />
                                            <span className="text-sm font-bold">+5%</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </GlassCard>
            </div>
        </div>
    );
};

export default PricingLive;
