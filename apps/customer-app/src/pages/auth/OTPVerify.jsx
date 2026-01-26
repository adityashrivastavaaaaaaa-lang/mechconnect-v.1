import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield } from 'lucide-react';
import OTPInput from '@mechconnect/shared/components/OTPInput';

const OTPVerify = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const phone = location.state?.phone || '9876543210';

    const [otp, setOtp] = useState('');
    const [countdown, setCountdown] = useState(30);
    const [canResend, setCanResend] = useState(false);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setCanResend(true);
        }
    }, [countdown]);

    const handleVerify = () => {
        if (otp.length === 4) {
            // Check if new user (mock)
            const isNewUser = true;
            if (isNewUser) {
                navigate('/auth/setup');
            } else {
                navigate('/');
            }
        }
    };

    const handleResend = () => {
        setCountdown(30);
        setCanResend(false);
        alert('OTP resent via SMS & WhatsApp');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="text-white mb-6 flex items-center gap-2 hover:gap-3 transition-all"
                >
                    <ArrowLeft size={20} /> Back
                </button>

                {/* Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-8">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Shield className="text-primary" size={32} />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-800 mb-2">Verify OTP</h1>
                        <p className="text-slate-600 text-sm">
                            Code sent to <span className="font-bold">+91 {phone}</span>
                        </p>
                        <p className="text-xs text-slate-500 mt-1">via SMS & WhatsApp</p>
                    </div>

                    {/* OTP Input */}
                    <div className="mb-6">
                        <OTPInput
                            length={4}
                            value={otp}
                            onChange={setOtp}
                            onComplete={handleVerify}
                        />
                    </div>

                    {/* Resend */}
                    <div className="text-center mb-6">
                        {canResend ? (
                            <button
                                onClick={handleResend}
                                className="text-primary font-bold text-sm"
                            >
                                Resend OTP
                            </button>
                        ) : (
                            <p className="text-slate-500 text-sm">
                                Resend in <span className="font-bold text-primary">{countdown}s</span>
                            </p>
                        )}
                    </div>

                    {/* Verify Button */}
                    <button
                        onClick={handleVerify}
                        disabled={otp.length !== 4}
                        className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all"
                    >
                        Verify & Continue
                    </button>

                    {/* Security Note */}
                    <div className="mt-6 bg-blue-50 rounded-xl p-3 flex items-start gap-2">
                        <Shield size={16} className="text-primary mt-0.5" />
                        <p className="text-xs text-slate-600">
                            Your number is secured with end-to-end encryption
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default OTPVerify;
