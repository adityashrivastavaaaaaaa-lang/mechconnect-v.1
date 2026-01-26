import React, { useState, useEffect } from 'react';
import GlassCard from '@mechconnect/shared/components/GlassCard';
import { MapPin, Navigation, Phone, User } from 'lucide-react';

import { useSocket } from '@mechconnect/shared/context/SocketContext';

const CommandCenter = () => {
    const { socket } = useSocket();
    const [activeJob, setActiveJob] = useState(null);

    // Mock initial data + State for updates
    const [jobs, setJobs] = useState([
        { id: 1, type: 'SOS - Flat Tyre', customer: 'Rahul Kumar', status: 'PENDING', lat: 28.4595, lng: 77.0266, time: '2m ago' },
        { id: 2, type: 'Scheduled - Service', customer: 'Amit Singh', status: 'IN_PROGRESS', lat: 28.5355, lng: 77.3910, time: '15m ago' },
    ]);

    useEffect(() => {
        if (!socket) return;

        // Listen for new SOS jobs from Backend
        socket.on('NEW_SOS', (newJob) => {
            console.log('🚨 Admin Received SOS:', newJob);
            setJobs(prev => [{
                id: newJob.id || newJob._id,
                type: `SOS - ${newJob.serviceType}`,
                customer: 'New Customer (Live)', // In real app, fetch user details
                status: newJob.status,
                lat: newJob.location?.lat,
                lng: newJob.location?.lng,
                time: 'Just Now'
            }, ...prev]);
        });

        // Also listen for Status Changes
        socket.on('STATUS_CHANGED', ({ jobId, status }) => {
            setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status } : j));
        });

        return () => {
            socket.off('NEW_SOS');
            socket.off('STATUS_CHANGED');
        };
    }, [socket]);

    const mechanics = [
        { id: 101, name: 'Mech Mike', status: 'AVAILABLE', lat: 28.4600, lng: 77.0300 },
        { id: 102, name: 'Towing Tom', status: 'BUSY', lat: 28.4500, lng: 77.0200 },
    ];

    return (
        <div className="h-[calc(100vh-80px)] p-6 flex gap-6">
            {/* Left: Job List */}
            <div className="w-1/3 flex flex-col gap-4 overflow-y-auto">
                <h2 className="text-2xl font-bold text-white mb-2">Active Dispatch</h2>
                {jobs.map(job => (
                    <div
                        key={job.id}
                        onClick={() => setActiveJob(job)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all ${activeJob?.id === job.id ? 'bg-blue-600/20 border-blue-500' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${job.type.includes('SOS') ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'}`}>
                                {job.type}
                            </span>
                            <span className="text-slate-400 text-xs">{job.time}</span>
                        </div>
                        <h3 className="text-white font-bold">{job.customer}</h3>
                        <p className="text-slate-400 text-sm flex items-center gap-1 mt-1">
                            <MapPin size={14} /> Sector 29, Gurgaon
                        </p>

                        {job.status === 'PENDING' && (
                            <button className="w-full mt-3 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-sm">
                                Assign Mechanic
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* Right: Map Area */}
            <GlassCard className="flex-1 relative overflow-hidden p-0 bg-slate-800">
                {/* Simulated Map Background */}
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/77.0266,28.4595,12,0/800x600?access_token=Pk.mock')] bg-cover opacity-50 flex items-center justify-center">
                    <p className="text-slate-500 font-bold">Map Component Integration (Google/Mapbox)</p>
                </div>

                {/* Mechanic Markers Simulation */}
                {mechanics.map(mech => (
                    <div
                        key={mech.id}
                        className="absolute flex flex-col items-center"
                        style={{ top: '40%', left: mech.id === 101 ? '40%' : '60%' }}
                    >
                        <div className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center shadow-lg ${mech.status === 'AVAILABLE' ? 'bg-green-500' : 'bg-orange-500'}`}>
                            <Navigation size={14} className="text-white transform rotate-45" />
                        </div>
                        <span className="bg-black/80 text-white text-xs px-2 py-1 rounded mt-1">{mech.name}</span>
                    </div>
                ))}

                {/* Customer Marker Simulation */}
                {activeJob && (
                    <div className="absolute flex flex-col items-center animate-bounce" style={{ top: '38%', left: '42%' }}>
                        <div className="w-10 h-10 rounded-full bg-red-500/30 flex items-center justify-center">
                            <div className="w-6 h-6 rounded-full bg-red-500 border-2 border-white"></div>
                        </div>
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded mt-1">SOS</span>
                    </div>
                )}
            </GlassCard>
        </div>
    );
};

export default CommandCenter;
