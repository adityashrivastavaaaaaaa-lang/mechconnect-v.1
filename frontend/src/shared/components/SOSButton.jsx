import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Phone } from 'lucide-react';

const SOSButton = ({ onClick, isActive = false }) => {
    return (
        <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onClick}
            className={`fixed bottom-24 right-6 z-30 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all ${isActive
                    ? 'bg-danger shadow-danger/50 animate-pulse'
                    : 'bg-gradient-to-br from-danger to-red-600 shadow-danger/30'
                }`}
        >
            <AlertCircle className="text-white" size={32} fill="white" />

            {/* Ripple Effect */}
            {isActive && (
                <span className="absolute inset-0 rounded-full bg-danger animate-ping opacity-75" />
            )}
        </motion.button>
    );
};

export default SOSButton;
