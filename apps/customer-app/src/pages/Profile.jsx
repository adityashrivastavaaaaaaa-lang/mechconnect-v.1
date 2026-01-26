import React, { useState } from 'react';
import { User, Shield, FileText, Plus, ChevronRight } from 'lucide-react';

const Profile = () => {
    // Mock User Data
    const user = {
        name: 'Aditya Shrivastava',
        phone: '+91 98765 43210',
        joined: 'Jan 2026'
    };

    const vehicles = [
        { id: 1, make: 'Ather', model: '450X', plate: 'HR 26 DQ 5555', color: 'bg-green-100 text-green-700' },
        { id: 2, make: 'Royal Enfield', model: 'Classic 350', plate: 'DL 10 SC 1234', color: 'bg-orange-100 text-orange-700' }
    ];

    const documents = [
        { title: 'Driving License', status: 'VERIFIED' },
        { title: 'Insurance Policy', status: 'EXPIRED' },
    ];

    return (
        <div className="pb-24 p-6">
            <h1 className="text-3xl font-bold text-slate-800 mb-6">My Profile</h1>

            {/* User Info */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6 flex items-center gap-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                    <User className="text-slate-400" size={32} />
                </div>
                <div>
                    <h2 className="font-bold text-lg text-slate-800">{user.name}</h2>
                    <p className="text-slate-500 text-sm font-bold">{user.phone}</p>
                    <p className="text-blue-500 text-xs font-bold mt-1">PRO MEMBER</p>
                </div>
            </div>

            {/* My Garage */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-slate-800 font-bold text-lg">My Garage</h3>
                    <button className="bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <Plus size={14} /> Add Bike
                    </button>
                </div>
                <div className="space-y-4">
                    {vehicles.map(bike => (
                        <div key={bike.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm relative overflow-hidden">
                            <div className={`absolute top-0 right-0 p-2 rounded-bl-xl ${bike.color} text-xs font-bold`}>
                                {bike.make}
                            </div>
                            <h4 className="font-bold text-slate-800 text-lg">{bike.model}</h4>
                            <p className="text-slate-400 font-bold uppercase text-sm tracking-wider">{bike.plate}</p>

                            <div className="flex gap-4 mt-4 border-t border-slate-50 pt-4">
                                <button className="flex-1 text-xs font-bold text-slate-500 hover:text-blue-600">Service History</button>
                                <button className="flex-1 text-xs font-bold text-slate-500 hover:text-blue-600">View Docs</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Digital Glovebox */}
            <div className="mb-6">
                <h3 className="text-slate-800 font-bold text-lg mb-4">Digital Glovebox</h3>
                <div className="bg-slate-50 rounded-xl p-2 space-y-2">
                    {documents.map((doc, i) => (
                        <div key={i} className="bg-white p-3 rounded-lg flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-50 rounded-lg text-blue-500">
                                    <FileText size={18} />
                                </div>
                                <span className="font-bold text-slate-700 text-sm">{doc.title}</span>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded ${doc.status === 'VERIFIED' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                {doc.status}
                            </span>
                        </div>
                    ))}
                    <button className="w-full py-3 text-slate-400 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-200 rounded-lg transition-colors">
                        <Plus size={16} /> Upload Document
                    </button>
                </div>
            </div>

            <button className="w-full py-4 bg-red-50 text-red-600 font-bold rounded-xl">
                Log Out
            </button>
        </div>
    );
};

export default Profile;
