import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Star } from 'lucide-react';

const CompleteJob = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { jobDetails, duration } = location.state || {};

    const [otp, setOtp] = useState(['', '', '', '']);
    const [verifying, setVerifying] = useState(false);

    const handleOtpChange = (index, value) => {
        if (value.length > 1) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 3) {
            document.getElementById(`otp-${index + 1}`)?.focus();
        }
    };

    const handleVerify = () => {
        const otpValue = otp.join('');
        if (otpValue.length !== 4) {
            alert('Please enter complete OTP');
            return;
        }

        setVerifying(true);

        setTimeout(() => {
            setVerifying(false);
            navigate('/job-completed', {
                state: { jobDetails, duration }
            });
        }, 1500);
    };

    const formatDuration = (seconds) => {
        const mins = Math.floor(seconds / 60);
        return `${mins} mins`;
    };

    return (
        <div className="min-h-screen bg-navy-900 text-white p-6 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={40} className="text-success" />
                    </div>
                    <h1 className="text-2xl font-bold mb-2">Job Complete!</h1>
                    <p className="text-text-secondary">Ask customer for OTP to finish</p>
                </div>

                {/* Job Summary */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Service</p>
                            <p className="font-bold text-white">{jobDetails?.service || 'Flat Tyre'}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Duration</p>
                            <p className="font-bold text-white">{formatDuration(duration || 1500)}</p>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-navy-700">
                        <p className="text-xs text-text-secondary uppercase font-bold mb-1">Earnings</p>
                        <p className="text-3xl font-bold text-success">₹{jobDetails?.earnings || 280}</p>
                    </div>
                </div>

                {/* OTP Input */}
                <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
                    <h3 className="font-bold text-white mb-4 text-center">Enter Customer OTP</h3>
                    <div className="flex gap-3 justify-center mb-4">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                className="w-14 h-14 text-center text-2xl font-bold bg-navy-900 border-2 border-navy-600 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                            />
                        ))}
                    </div>
                    <p className="text-xs text-text-secondary text-center">
                        Customer will provide this 4-digit code
                    </p>
                </div>

                {/* Verify Button */}
                <button
                    onClick={handleVerify}
                    disabled={verifying || otp.join('').length !== 4}
                    className="w-full py-4 bg-success text-white font-bold rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:bg-green-600 disabled:bg-navy-700 disabled:shadow-none disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                    {verifying ? (
                        <>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            Verifying...
                        </>
                    ) : (
                        'Verify & Complete'
                    )}
                </button>
            </motion.div>
        </div>
    );
};

export default CompleteJob;
