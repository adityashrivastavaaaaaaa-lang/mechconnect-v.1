import React from 'react';

const SocialButton = ({ icon, label, onClick, color = 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-slate-50' }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-3 ${color}`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );
};

export default SocialButton;
