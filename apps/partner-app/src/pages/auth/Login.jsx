import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { API_URL } from '@mechconnect/shared/config';

const Login = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('PHONE'); // PHONE, OTP
    const [error, setError] = useState('');

    const handleSendOTP = async () => {
        try {
            await axios.post(`${API_URL}/api/auth/otp/send`, { phone });
            setStep('OTP');
        } catch (err) {
            setError('Failed to send OTP');
        }
    };

    const handleVerify = async () => {
        try {
            const res = await axios.post(`${API_URL}/api/auth/otp/verify`, { phone, otp, role: 'partner' });
            localStorage.setItem('partnerToken', res.data.token);

            if (res.data.user?.isVerified) {
                navigate('/dashboard');
            } else {
                navigate('/auth/kyc');
            }
        } catch (err) {
            setError('Invalid Code');
        }
    };

    return (
        <div className="min-h-screen bg-navy-900 text-white p-6 flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-2">Partner Login</h1>
            <p className="text-text-secondary mb-8">Join the network of professional mechanics</p>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            {step === 'PHONE' ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="bg-navy-800 p-4 rounded-xl border border-navy-700 mb-6">
                        <label className="text-xs font-bold text-text-secondary uppercase">Phone Number</label>
                        <div className="flex items-center gap-3 mt-1">
                            <span className="font-bold text-text-secondary">+91</span>
                            <input
                                type="tel"
                                className="flex-1 font-bold text-lg outline-none bg-transparent text-white"
                                placeholder="98765 43210"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                            />
                        </div>
                    </div>
                    <button onClick={handleSendOTP} className="w-full py-4 bg-success text-white rounded-xl font-bold text-lg hover:bg-green-600 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                        Get OTP
                    </button>
                    <div className="mt-8 text-center text-text-secondary text-sm">
                        New Partner? <span className="text-success font-bold">Register via Admin</span>
                    </div>
                </motion.div>
            ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="bg-navy-800 p-4 rounded-xl border border-navy-700 mb-6">
                        <label className="text-xs font-bold text-text-secondary uppercase">Enter OTP</label>
                        <input
                            type="text"
                            className="w-full font-bold text-3xl outline-none bg-transparent text-white tracking-widest text-center mt-2"
                            placeholder="• • • • • •"
                            value={otp}
                            maxLength={6}
                            onChange={(e) => setOtp(e.target.value)}
                        />
                    </div>
                    <button onClick={handleVerify} className="w-full py-4 bg-success text-white rounded-xl font-bold text-lg hover:bg-green-600 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                        Verify & Login
                    </button>
                    <button onClick={() => setStep('PHONE')} className="w-full py-4 text-text-secondary font-bold hover:text-white">Change Phone</button>
                </motion.div>
            )}
        </div>
    );
};

export default Login;
