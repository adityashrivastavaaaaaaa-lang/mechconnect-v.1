import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ChevronRight, Check } from 'lucide-react';

const SwipeButton = ({ onSwipe, text = "Swipe to Confirm", color = "bg-blue-600" }) => {
    const [completed, setCompleted] = useState(false);
    const x = useMotionValue(0);
    const opacity = useTransform(x, [0, 200], [1, 0]);
    const bgOpacity = useTransform(x, [0, 200], [1, 0.5]);

    const handleDragEnd = (_, info) => {
        if (info.offset.x > 200) {
            setCompleted(true);
            onSwipe();
        } else {
            // Reset
            x.set(0);
        }
    };

    if (completed) {
        return (
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className={`w-full p-4 rounded-xl ${color} text-white font-bold flex items-center justify-center gap-2`}>
                <Check size={24} /> Confirmed
            </motion.div>
        )
    }

    return (
        <div className="relative w-full h-14 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex items-center shadow-inner">
            <motion.div style={{ opacity }} className="absolute w-full text-center text-slate-500 dark:text-slate-400 font-bold text-sm pointer-events-none uppercase tracking-wider">
                {text}
            </motion.div>

            <motion.div
                style={{ x }}
                drag="x"
                dragConstraints={{ left: 0, right: 250 }}
                dragSnapToOrigin={true}
                onDragEnd={handleDragEnd}
                className={`w-14 h-14 ${color} rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing shadow-lg z-10`}
            >
                <ChevronRight className="text-white" />
            </motion.div>
        </div>
    );
};

export default SwipeButton;
