import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wrench, Clock, Zap, Camera } from 'lucide-react';
import SwipeButton from '@mechconnect/shared/components/SwipeButton';

const StartJob = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { jobDetails } = location.state || {};

    const [timer, setTimer] = useState(0);
    const [photoTaken, setPhotoTaken] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handlePhoto = () => {
        setPhotoTaken(true);
        alert('Photo captured (Camera integration required)');
    };

    const handleComplete = () => {
        navigate('/complete-job', { state: { jobDetails, duration: timer } });
    };

    const isEV = jobDetails?.bikeType === 'EV';

    return (
        <div className="min-h-screen bg-navy-900 text-white pb-24">
            {/* Header */}
            <div className="bg-navy-800 border-b border-navy-700 p-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold">Service in Progress</h1>
                        <p className="text-text-secondary text-sm">{jobDetails?.service || 'Flat Tyre Repair'}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-1">Earnings</p>
                        <p className="text-2xl font-bold text-success">₹{jobDetails?.earnings || 280}</p>
                    </div>
                </div>

                {/* Timer */}
                <div className="bg-navy-900 border border-navy-700 rounded-xl p-4 flex items-center justify-center gap-3">
                    <Clock className="text-primary" size={24} />
                    <div>
                        <p className="text-xs text-text-secondary uppercase font-bold">Time Elapsed</p>
                        <p className="text-3xl font-bold text-white">{formatTime(timer)}</p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                {/* EV Diagnostic (if EV) */}
                {isEV && (
                    <div className="bg-gradient-to-br from-primary/20 to-blue-600/20 border-2 border-primary/30 rounded-2xl p-6 mb-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                                <Zap className="text-primary" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">EV Diagnostic Tool</h3>
                                <p className="text-xs text-text-secondary">Battery health check</p>
                            </div>
                        </div>
                        <button
                            onClick={() => alert('EV Diagnostic Tool (To be integrated)')}
                            className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-colors"
                        >
                            Run Diagnostics
                        </button>
                    </div>
                )}

                {/* Photo Documentation */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
                    <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Camera size={20} className="text-primary" />
                        Photo Documentation
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={handlePhoto}
                            className={`py-3 rounded-xl font-bold text-sm transition-colors ${photoTaken
                                ? 'bg-success/20 text-success border-2 border-success'
                                : 'bg-navy-700 text-white border border-navy-600 hover:bg-navy-600'
                                }`}
                        >
                            {photoTaken ? '✓ Before Photo' : 'Take Before Photo'}
                        </button>
                        <button
                            onClick={handlePhoto}
                            className="py-3 bg-navy-700 text-white border border-navy-600 rounded-xl font-bold text-sm hover:bg-navy-600 transition-colors"
                        >
                            Take After Photo
                        </button>
                    </div>
                </div>

                {/* Checklist */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
                    <h3 className="font-bold text-white mb-4">Service Checklist</h3>
                    <div className="space-y-3">
                        {[
                            'Inspect the issue',
                            'Explain to customer',
                            'Perform repair',
                            'Test functionality',
                            'Clean work area'
                        ].map((item, index) => (
                            <label key={index} className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 rounded border-2 border-navy-600 bg-navy-900 checked:bg-primary checked:border-primary"
                                />
                                <span className="text-sm text-text-secondary">{item}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Complete Job */}
                <SwipeButton
                    onSwipe={handleComplete}
                    text="SWIPE TO COMPLETE"
                    color="bg-success shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                />

                {/* Help */}
                <div className="mt-6 text-center">
                    <button className="text-sm text-text-secondary font-bold hover:text-white">
                        Need Help? Contact Support
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StartJob;
