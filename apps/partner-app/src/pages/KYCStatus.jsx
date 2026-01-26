import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

const KYCStatus = () => {
    const navigate = useNavigate();

    const kycStatus = {
        status: 'pending', // pending, approved, rejected
        submittedDate: '22 Jan 2026',
        documents: [
            { name: 'Government ID', status: 'verified' },
            { name: 'Skill Certificate', status: 'pending' },
        ],
    };

    return (
        <div className="min-h-screen bg-navy-900 text-white p-6 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Status Icon */}
                <div className="text-center mb-8">
                    <div className="w-24 h-24 bg-warning/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Clock size={48} className="text-warning" />
                    </div>
                    <h1 className="text-2xl font-bold mb-2">KYC Under Review</h1>
                    <p className="text-text-secondary">Your documents are being verified</p>
                </div>

                {/* Details Card */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
                    <div className="mb-4">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-1">Submitted On</p>
                        <p className="font-bold text-white">{kycStatus.submittedDate}</p>
                    </div>

                    <div className="pt-4 border-t border-navy-700">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-3">Documents</p>
                        <div className="space-y-2">
                            {kycStatus.documents.map((doc, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-navy-900 rounded-lg">
                                    <span className="text-sm text-white">{doc.name}</span>
                                    {doc.status === 'verified' ? (
                                        <span className="flex items-center gap-1 text-xs font-bold text-success">
                                            <CheckCircle size={14} />
                                            Verified
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1 text-xs font-bold text-warning">
                                            <Clock size={14} />
                                            Pending
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Info */}
                <div className="bg-primary/10 border border-primary/30 rounded-xl p-4 mb-6">
                    <p className="text-sm text-primary font-bold mb-2">ℹ️ What's Next?</p>
                    <ul className="text-xs text-text-secondary space-y-1">
                        <li>• Verification typically takes 24-48 hours</li>
                        <li>• You'll receive a notification once approved</li>
                        <li>• Contact support if you have questions</li>
                    </ul>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full py-4 bg-navy-700 border border-navy-600 text-white font-bold rounded-xl hover:bg-navy-600 transition-colors"
                    >
                        Back to Dashboard
                    </button>
                    <button className="w-full text-sm text-text-secondary font-bold hover:text-white">
                        Contact Support
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default KYCStatus;
