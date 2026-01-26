import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Shield, Lock, Mail, AlertCircle, CheckCircle } from 'lucide-react';
import { API_URL } from '@mechconnect/shared/config';

const Login = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        password: '',
        role: 'admin'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const url = isLogin
                ? `${API_URL}/api/auth/login`
                : `${API_URL}/api/auth/register`;

            const res = await axios.post(url, formData);

            // Check if user is actually admin
            if (res.data.user.role !== 'admin') {
                setError('Access Denied. You are not an administrator.');
                setLoading(false);
                return;
            }

            localStorage.setItem('adminToken', res.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-navy-900 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(31,106,255,0.05),transparent_70%)] pointer-events-none" />
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-md bg-navy-800/80 backdrop-blur-xl border border-navy-700 rounded-3xl p-8 shadow-2xl relative z-10"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-navy-700 shadow-inner">
                        <Shield className="text-primary" size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Admin Portal</h1>
                    <p className="text-text-secondary text-sm">Secure Access Gateway</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-danger/10 border border-danger/20 text-danger p-3 rounded-xl mb-6 text-sm flex items-center gap-2"
                    >
                        <AlertCircle size={16} />
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-all"
                                placeholder="Admin Name"
                                required={!isLogin}
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Phone Number</label>
                        <div className="relative">
                            <Shield className="absolute left-4 top-3.5 text-text-secondary" size={18} />
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full bg-navy-900 border border-navy-700 rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-primary transition-all"
                                placeholder="9999999999"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-3.5 text-text-secondary" size={18} />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full bg-navy-900 border border-navy-700 rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-primary transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-[0_4px_20px_rgba(31,106,255,0.3)] transition-all flex items-center justify-center gap-2 mt-4"
                    >
                        {loading ? 'Processing...' : (isLogin ? 'Authenticate' : 'Create Admin Account')}
                        {!loading && <CheckCircle size={18} />}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-xs text-text-secondary hover:text-white transition-colors"
                    >
                        {isLogin ? "Need an admin account? Register" : "Already have access? Login"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
