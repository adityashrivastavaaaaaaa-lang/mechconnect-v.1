import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ size = 'md', color = 'primary', text = '' }) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16',
    };

    const colorClasses = {
        primary: 'border-primary',
        success: 'border-success',
        warning: 'border-warning',
        danger: 'border-danger',
        white: 'border-white',
    };

    return (
        <div className="flex flex-col items-center justify-center gap-3">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className={`${sizeClasses[size]} border-4 ${colorClasses[color]} border-t-transparent rounded-full`}
            />
            {text && (
                <p className="text-sm font-bold text-gray-600">{text}</p>
            )}
        </div>
    );
};

export default LoadingSpinner;
