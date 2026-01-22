import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';

const JobFeed = ({ incomingJob, onAccept, onDecline }) => {
    return (
        <AnimatePresence>
            {incomingJob && (
                <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} className="fixed bottom-0 left-0 right-0 p-4 z-50">
                    <div className="bg-navy-800 border-2 border-primary border-t-4 border-t-success rounded-3xl p-6 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-navy-700"><div className="h-full bg-success animate-[width_10s_linear] w-[100%]"></div></div>

                        <div className="mb-6">
                            <h2 className="text-3xl font-bold text-white mb-1">{incomingJob.serviceType}</h2>
                            <div className="flex gap-3 text-sm text-text-secondary">
                                <span className="bg-navy-900 px-2 py-1 rounded-md border border-navy-700">{incomingJob.bikeType}</span>
                                <span className="bg-navy-900 px-2 py-1 rounded-md border border-navy-700">2.4 km away</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={onDecline} className="py-4 rounded-xl font-bold text-text-secondary hover:bg-navy-700 transition-colors">Decline</button>
                            <button onClick={onAccept} className="py-4 bg-success text-white rounded-xl font-bold text-lg hover:bg-green-600 shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all">ACCEPT JOB</button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default JobFeed;
