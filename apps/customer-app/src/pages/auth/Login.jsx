import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, Chrome, Apple, Facebook, Shield, Zap } from 'lucide-react';
import SocialButton from '@mechconnect/shared/components/SocialButton';

const Login = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [useBiometric, setUseBiometric] = useState(false);

    const handlePhoneLogin = async (e) => {
        e.preventDefault();
        if (phone.length === 10) {
            // Mock OTP send
            navigate('/auth/verify', { state: { phone } });
        }
    };

    const handleSocialLogin = (provider) => {
        // Mock social login
        alert(`Logging in with ${provider}...`);
        navigate('/');
    };

    const handleBiometric = () => {
        // Mock biometric auth
        alert('Face ID / Fingerprint authentication...');
        setTimeout(() => {
            navigate('/');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Logo & Header */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                        <Zap className="text-primary" size={40} fill="currentColor" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Welcome to MechConnect</h1>
                    <p className="text-blue-100 text-sm">Your bike's best friend</p>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-8">
                    {/* Biometric Quick Login (Returning Users) */}
                    {useBiometric && (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="mb-6 text-center"
                        >
                            <button
                                onClick={handleBiometric}
                                className="w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg"
                            >
                                <Shield className="text-white" size={28} />
                            </button>
                            <p className="text-sm text-slate-600 font-bold">Tap for Face ID / Fingerprint</p>
                            <button
                                onClick={() => setUseBiometric(false)}
                                className="text-xs text-primary mt-2"
                            >
                                Use phone instead
                            </button>
                        </motion.div>
                    )}

                    {!useBiometric && (
                        <>
                            {/* Phone Login */}
                            <form onSubmit={handlePhoneLogin} className="mb-6">
                                <label className="block text-sm font-bold text-slate-700 mb-2">
                                    Mobile Number
                                </label>
                                <div className="flex items-center bg-slate-50 rounded-xl border-2 border-slate-200 focus-within:border-primary transition-colors">
                                    <div className="px-4 border-r border-slate-200">
                                        <span className="text-slate-600 font-bold">+91</span>
                                    </div>
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                        placeholder="Enter 10-digit number"
                                        className="flex-1 px-4 py-4 bg-transparent border-none outline-none text-slate-800 font-medium"
                                        maxLength={10}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={phone.length !== 10}
                                    className="w-full mt-4 py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all"
                                >
                                    Continue with OTP
                                </button>
                            </form>

                            {/* Divider */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex-1 h-px bg-slate-200"></div>
                                <span className="text-xs text-slate-400 font-bold uppercase">Or continue with</span>
                                <div className="flex-1 h-px bg-slate-200"></div>
                            </div>

                            {/* Social Login */}
                            <div className="space-y-3">
                                <SocialButton
                                    icon={<Chrome size={20} />}
                                    label="Continue with Google"
                                    onClick={() => handleSocialLogin('Google')}
                                    color="bg-white border-2 border-slate-200 text-slate-700 hover:bg-slate-50"
                                />
                                <SocialButton
                                    icon={<Apple size={20} />}
                                    label="Continue with Apple"
                                    onClick={() => handleSocialLogin('Apple')}
                                    color="bg-gray-900 text-white hover:bg-gray-800"
                                />
                                <SocialButton
                                    icon={<Facebook size={20} />}
                                    label="Continue with Facebook"
                                    onClick={() => handleSocialLogin('Facebook')}
                                    color="bg-blue-600 text-white hover:bg-blue-700"
                                />
                            </div>

                            {/* Biometric Toggle */}
                            <button
                                onClick={() => setUseBiometric(true)}
                                className="w-full mt-6 text-sm text-primary font-bold"
                            >
                                Enable biometric login
                            </button>
                        </>
                    )}

                    {/* Terms */}
                    <p className="text-xs text-slate-500 text-center mt-6">
                        By continuing, you agree to our{' '}
                        <a href="#" className="text-primary font-bold">Terms</a> and{' '}
                        <a href="#" className="text-primary font-bold">Privacy Policy</a>
                    </p>
                </div>

                {/* Skip Option */}
                <button
                    onClick={() => navigate('/')}
                    className="w-full mt-6 text-white text-sm font-bold"
                >
                    Skip for now, browse services →
                </button>
            </motion.div>
        </div>
    );
};

export default Login;
