import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';

const DigiLockerConnect = ({ onSuccess, onSkip }) => {
    const [isConnecting, setIsConnecting] = useState(false);
    const [isConnected, setIsConnected] = useState(false);
    const [documents, setDocuments] = useState(null);

    const handleConnect = () => {
        setIsConnecting(true);

        // Mock DigiLocker OAuth flow
        setTimeout(() => {
            // Simulate successful connection and document fetch
            setDocuments({
                dl: {
                    number: 'DL1420110012345',
                    name: 'Aditya Shrivastava',
                    validity: '2028-12-31',
                    verified: true
                },
                rc: {
                    number: 'HR26DQ5555',
                    owner: 'Aditya Shrivastava',
                    make: 'Ather',
                    model: '450X',
                    year: '2024',
                    verified: true
                },
                insurance: {
                    policyNumber: 'POL123456789',
                    provider: 'HDFC ERGO',
                    validity: '2025-06-30',
                    verified: true
                }
            });
            setIsConnected(true);
            setIsConnecting(false);

            // Call success callback with fetched data
            if (onSuccess) {
                onSuccess(documents);
            }
        }, 2000);
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6">
            {!isConnected ? (
                <>
                    {/* DigiLocker Header */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                            <Shield className="text-white" size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                DigiLocker Integration
                                <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold">
                                    Govt. Verified
                                </span>
                            </h3>
                            <p className="text-xs text-slate-500">Instant document verification</p>
                        </div>
                    </div>

                    {/* Benefits */}
                    <div className="bg-blue-50 rounded-xl p-4 mb-4">
                        <p className="text-sm font-bold text-slate-800 mb-2">Auto-fetch your documents:</p>
                        <ul className="space-y-1 text-xs text-slate-600">
                            <li className="flex items-center gap-2">
                                <CheckCircle size={14} className="text-green-600" />
                                Driving License (DL)
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle size={14} className="text-green-600" />
                                Registration Certificate (RC)
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle size={14} className="text-green-600" />
                                Insurance Policy
                            </li>
                        </ul>
                    </div>

                    {/* Security Note */}
                    <div className="bg-slate-50 rounded-xl p-3 mb-4 flex items-start gap-2">
                        <Shield size={16} className="text-slate-600 mt-0.5" />
                        <div>
                            <p className="text-xs text-slate-700 font-bold mb-1">Secure & Consent-Driven</p>
                            <p className="text-xs text-slate-600">
                                Your documents are fetched directly from government databases with your explicit consent.
                                We never store sensitive data.
                            </p>
                        </div>
                    </div>

                    {/* Connect Button */}
                    <button
                        onClick={handleConnect}
                        disabled={isConnecting}
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl shadow-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                    >
                        {isConnecting ? (
                            <>
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                />
                                Connecting to DigiLocker...
                            </>
                        ) : (
                            <>
                                <Shield size={20} />
                                Sign In with DigiLocker
                            </>
                        )}
                    </button>

                    {/* Skip Option */}
                    <button
                        onClick={onSkip}
                        className="w-full mt-3 text-sm text-slate-500 font-bold hover:text-slate-700"
                    >
                        Skip, I'll upload manually later
                    </button>
                </>
            ) : (
                <>
                    {/* Success State */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                    >
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <CheckCircle className="text-green-600" size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-1">Documents Verified!</h3>
                            <p className="text-sm text-slate-600">Successfully fetched from DigiLocker</p>
                        </div>

                        {/* Fetched Documents */}
                        <div className="space-y-3">
                            {/* Driving License */}
                            <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <FileText size={16} className="text-green-600" />
                                        <span className="font-bold text-sm text-slate-800">Driving License</span>
                                    </div>
                                    <CheckCircle size={16} className="text-green-600" />
                                </div>
                                <p className="text-xs text-slate-600">
                                    {documents?.dl.number} • Valid till {documents?.dl.validity}
                                </p>
                            </div>

                            {/* Registration Certificate */}
                            <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <FileText size={16} className="text-green-600" />
                                        <span className="font-bold text-sm text-slate-800">Registration Certificate</span>
                                    </div>
                                    <CheckCircle size={16} className="text-green-600" />
                                </div>
                                <p className="text-xs text-slate-600">
                                    {documents?.rc.number} • {documents?.rc.make} {documents?.rc.model}
                                </p>
                            </div>

                            {/* Insurance */}
                            <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <Shield size={16} className="text-green-600" />
                                        <span className="font-bold text-sm text-slate-800">Insurance Policy</span>
                                    </div>
                                    <CheckCircle size={16} className="text-green-600" />
                                </div>
                                <p className="text-xs text-slate-600">
                                    {documents?.insurance.provider} • Valid till {documents?.insurance.validity}
                                </p>
                            </div>
                        </div>

                        {/* Info */}
                        <div className="mt-4 bg-blue-50 rounded-xl p-3 flex items-start gap-2">
                            <AlertCircle size={16} className="text-blue-600 mt-0.5" />
                            <p className="text-xs text-blue-900">
                                These documents are legally valid and can be shown to authorities during roadside checks.
                            </p>
                        </div>
                    </motion.div>
                </>
            )}

            {/* Powered by DigiLocker */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-500">
                <span>Powered by</span>
                <span className="font-bold text-blue-600">DigiLocker</span>
                <ExternalLink size={12} />
            </div>
        </div>
    );
};

export default DigiLockerConnect;
