import React, { useState } from 'react';
import GlassCard from '@mechconnect/shared/components/GlassCard';
import { Truck, Fuel, Zap, AlertTriangle } from 'lucide-react';

const BookService = ({
    services,
    onSelectService,
    bikeType,
    setBikeType,
    showBikeSelector,
    setShowBikeSelector
}) => {
    return (
        <GlassCard className="rounded-b-none border-b-0 h-[60vh] slide-up">
            {/* Bike Selector Header */}
            <div onClick={() => setShowBikeSelector(!showBikeSelector)} className="flex items-center justify-between p-2 mb-4 bg-slate-100/50 rounded-xl cursor-pointer">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${bikeType === 'EV' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                        {bikeType === 'EV' ? <Zap size={20} /> : <Fuel size={20} />}
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 font-bold uppercase">Active Vehicle</p>
                        <h3 className="font-bold text-slate-800">{bikeType === 'EV' ? 'Ather 450X (EV)' : 'Honda Activa (ICE)'}</h3>
                    </div>
                </div>
                <span className="text-blue-600 text-xs font-bold">CHANGE</span>
            </div>

            {showBikeSelector && (
                <div className="grid grid-cols-3 gap-2 mb-4">
                    {['ICE', 'EV', 'PREMIUM'].map(type => (
                        <button key={type} onClick={() => { setBikeType(type); setShowBikeSelector(false); }} className={`p-3 rounded-xl border-2 font-bold text-xs ${bikeType === type ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-400'}`}>
                            {type}
                        </button>
                    ))}
                </div>
            )}

            <h2 className="text-xl font-bold mb-4 text-slate-800">What do you need?</h2>

            <div className="grid grid-cols-2 gap-3 pb-20 overflow-auto h-full">
                {/* EV Specific or General Services */}
                {bikeType === 'EV' && (
                    <button onClick={() => onSelectService({ name: 'EV Charging', price: { base: 250 } })} className="bg-green-50 p-4 rounded-xl text-left border border-green-200">
                        <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center mb-2 text-green-700"><Zap size={20} /></div>
                        <h3 className="font-bold text-green-800">Portable Charge</h3>
                        <p className="text-xs text-green-600">₹250 start</p>
                    </button>
                )}

                {services.map(s => (
                    <button key={s._id} onClick={() => onSelectService(s)} className="bg-slate-50 p-4 rounded-xl text-left border border-slate-200 hover:border-blue-400 transition-colors">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-2 text-blue-600"><Truck size={20} /></div>
                        <h3 className="font-bold text-slate-700">{s.name}</h3>
                        <p className="text-xs text-slate-500">₹{s.price.base}</p>
                    </button>
                ))}
            </div>
        </GlassCard>
    );
};

export default BookService;
