import React from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className, onClick }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onClick}
            className={clsx(
                "bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-xl rounded-2xl p-4 text-slate-900 dark:text-white",
                className
            )}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
