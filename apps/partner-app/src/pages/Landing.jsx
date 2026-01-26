import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wrench, TrendingUp, Shield, ChevronRight, LogIn } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-navy-900 text-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/20 to-transparent pointer-events-none" />
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 flex flex-col min-h-screen p-6">

                {/* Navbar / Logo */}
                <div className="flex justify-between items-center py-4 mb-8">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                            <Wrench className="text-white" size={20} />
                        </div>
                        <span className="font-bold text-xl tracking-tight">MechConnect <span className="text-primary text-sm block -mt-1 font-normal">Partner</span></span>
                    </div>
                </div>

                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex-1 flex flex-col justify-center"
                >
                    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                        Turn Your Skills Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">High Earnings</span>
                    </h1>
                    <p className="text-text-secondary text-lg mb-8 leading-relaxed">
                        Join India's largest network of mechanics. Get jobs instantly, track earnings, and grow your business.
                    </p>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-10">
                        <div className="bg-navy-800/50 border border-navy-700 p-4 rounded-2xl backdrop-blur-sm">
                            <TrendingUp className="text-success mb-2" size={24} />
                            <h3 className="font-bold text-white">Daily Payouts</h3>
                            <p className="text-xs text-text-secondary">Instant withdrawal</p>
                        </div>
                        <div className="bg-navy-800/50 border border-navy-700 p-4 rounded-2xl backdrop-blur-sm">
                            <Shield className="text-primary mb-2" size={24} />
                            <h3 className="font-bold text-white">Full Insurance</h3>
                            <p className="text-xs text-text-secondary">Coverage on jobs</p>
                        </div>
                    </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="space-y-4 pb-8"
                >
                    <button
                        onClick={() => navigate('/auth/login')}
                        className="w-full py-4 bg-primary hover:bg-blue-600 rounded-xl text-white font-bold text-lg shadow-[0_4px_20px_rgba(31,106,255,0.4)] flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                        Login / Sign Up
                        <ChevronRight size={20} />
                    </button>

                    <p className="text-center text-xs text-text-secondary mt-4">
                        By continuing, you agree to our Terms of Service & Privacy Policy.
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Landing;
