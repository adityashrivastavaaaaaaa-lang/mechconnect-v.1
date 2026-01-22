import React from 'react';

const JobHistory = () => {
    return (
        <div className="p-4 bg-slate-50 min-h-screen">
            <h1 className="text-2xl font-bold mb-4">Past Jobs</h1>
            <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-slate-800">Flat Tyre Fix</h3>
                            <p className="text-xs text-slate-500">Today, 10:30 AM</p>
                        </div>
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">COMPLETED</span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                        <span className="font-bold text-slate-800">₹299</span>
                        <button className="text-blue-600 font-bold text-sm">Invoice</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobHistory;
