import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Wrench } from 'lucide-react';
import SwipeButton from '@mechconnect/shared/components/SwipeButton';

const ActiveJob = ({ activeJob, jobStatus, setJobStatus, onComplete }) => {
    return (
        <AnimatePresence mode="wait">
            {activeJob && (
                <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-navy-800 rounded-3xl p-5 border border-navy-700">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-white">{activeJob.serviceType}</h2>
                            <div className="flex items-center gap-2 mt-1 text-text-secondary text-sm">
                                {activeJob.bikeType === 'EV' ? <Zap size={14} className="text-green-400" /> : <Wrench size={14} />}
                                <span>{activeJob.bikeType === 'EV' ? 'Electric Vehicle' : 'ICE Vehicle'}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="block text-2xl font-bold text-success">₹{activeJob.price}</span>
                            <span className="text-xs text-text-secondary uppercase">Cash</span>
                        </div>
                    </div>

                    {/* Workflow Swipes */}
                    {jobStatus === 'EN_ROUTE' && <SwipeButton onSwipe={() => setJobStatus('ARRIVED')} text="Swipe to Arrive" color="bg-blue-600" />}
                    {jobStatus === 'ARRIVED' && <SwipeButton onSwipe={() => setJobStatus('IN_PROGRESS')} text="Swipe to Start Work" color="bg-yellow-500" />}
                    {jobStatus === 'IN_PROGRESS' && (
                        <div className="space-y-3">
                            {activeJob.bikeType === 'EV' && (
                                <button className="w-full py-3 bg-navy-900 rounded-xl text-success font-bold text-sm border border-success/30 flex items-center justify-center gap-2">
                                    <Zap size={16} /> Open EV Diagnostic Tool
                                </button>
                            )}
                            <SwipeButton onSwipe={onComplete} text="Swipe to Complete" color="bg-green-600" />
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ActiveJob;
