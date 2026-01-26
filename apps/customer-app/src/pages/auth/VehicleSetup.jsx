import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    User, MapPin, Bike, FileText, Upload,
    CheckCircle, ArrowRight, Zap, Search
} from 'lucide-react';

const VehicleSetup = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        addressType: 'home',
        brand: '',
        model: '',
        variant: '',
        year: '',
        registrationNumber: '',
        mileage: '',
        usage: 'commuting',
    });

    const brands = ['Ather', 'Ola Electric', 'Honda', 'Royal Enfield', 'Bajaj', 'TVS', 'Hero'];
    const years = Array.from({ length: 15 }, (_, i) => new Date().getFullYear() - i);

    const handleAIFetch = () => {
        if (formData.registrationNumber.length >= 6) {
            // Mock AI pre-fill from RTO database
            alert('Fetching vehicle details from RTO...');
            setTimeout(() => {
                setFormData({
                    ...formData,
                    brand: 'Ather',
                    model: '450X',
                    variant: 'Pro',
                    year: '2024',
                });
            }, 1000);
        }
    };

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            navigate('/');
        }
    };

    const handleSkip = () => {
        navigate('/');
    };

    const progress = (step / 3) * 100;

    return (
        <div className="min-h-screen bg-slate-50 pb-24">
            {/* Progress Bar */}
            <div className="sticky top-0 bg-white shadow-sm z-10">
                <div className="h-1 bg-slate-200">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-primary"
                    />
                </div>
                <div className="p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-500 font-bold uppercase">Step {step} of 3</p>
                        <p className="font-bold text-slate-800">
                            {step === 1 && 'Personal Details'}
                            {step === 2 && 'Vehicle Information'}
                            {step === 3 && 'Preferences'}
                        </p>
                    </div>
                    <button
                        onClick={handleSkip}
                        className="text-sm text-primary font-bold"
                    >
                        Skip for now
                    </button>
                </div>
            </div>

            <div className="p-6 max-w-md mx-auto">
                {/* Step 1: Personal Details */}
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                    >
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                                    <User className="text-primary" size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">About You</h2>
                                    <p className="text-xs text-slate-500">Help us personalize your experience</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-primary transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Service Address</label>
                                    <div className="relative">
                                        <MapPin size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            placeholder="Enter your address"
                                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                    <div className="flex gap-2 mt-2">
                                        {['home', 'office', 'other'].map((type) => (
                                            <button
                                                key={type}
                                                onClick={() => setFormData({ ...formData, addressType: type })}
                                                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${formData.addressType === type
                                                    ? 'bg-primary text-white'
                                                    : 'bg-slate-100 text-slate-600'
                                                    }`}
                                            >
                                                {type.charAt(0).toUpperCase() + type.slice(1)}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Step 2: Vehicle Information */}
                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                    >
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                                    <Bike className="text-green-600" size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">Your Bike</h2>
                                    <p className="text-xs text-slate-500">Add vehicle details for better service</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {/* AI Pre-Fill */}
                                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Zap size={16} className="text-purple-600" />
                                        <p className="text-sm font-bold text-purple-900">AI Auto-Fill</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={formData.registrationNumber}
                                            onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value.toUpperCase() })}
                                            placeholder="Enter plate number"
                                            className="flex-1 px-3 py-2 bg-white border border-purple-200 rounded-lg outline-none text-sm"
                                        />
                                        <button
                                            onClick={handleAIFetch}
                                            className="px-4 py-2 bg-purple-600 text-white rounded-lg font-bold text-sm hover:bg-purple-700"
                                        >
                                            <Search size={16} />
                                        </button>
                                    </div>
                                    <p className="text-xs text-purple-600 mt-2">Fetches details from RTO database</p>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Brand</label>
                                        <select
                                            value={formData.brand}
                                            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-primary"
                                        >
                                            <option value="">Select</option>
                                            {brands.map((brand) => (
                                                <option key={brand} value={brand}>{brand}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Year</label>
                                        <select
                                            value={formData.year}
                                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-primary"
                                        >
                                            <option value="">Select</option>
                                            {years.map((year) => (
                                                <option key={year} value={year}>{year}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Current Mileage (ODO)</label>
                                    <input
                                        type="number"
                                        value={formData.mileage}
                                        onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                                        placeholder="e.g., 2450 km"
                                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-primary"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Step 3: Preferences */}
                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                    >
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center">
                                    <CheckCircle className="text-orange-600" size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">Almost Done!</h2>
                                    <p className="text-xs text-slate-500">Help us serve you better</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-3">Primary Usage</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {[
                                            { value: 'commuting', label: 'Daily Commute', icon: '🏢' },
                                            { value: 'touring', label: 'Long Trips', icon: '🏍️' },
                                        ].map((option) => (
                                            <button
                                                key={option.value}
                                                onClick={() => setFormData({ ...formData, usage: option.value })}
                                                className={`p-4 rounded-xl border-2 transition-all ${formData.usage === option.value
                                                    ? 'border-primary bg-blue-50'
                                                    : 'border-slate-200 bg-white hover:border-slate-300'
                                                    }`}
                                            >
                                                <div className="text-3xl mb-2">{option.icon}</div>
                                                <p className="font-bold text-slate-800 text-sm">{option.label}</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-blue-50 rounded-xl p-4">
                                    <p className="text-sm text-slate-700 mb-2">
                                        <span className="font-bold">Pro Tip:</span> We'll send you service reminders based on your usage pattern!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Next Button */}
                <button
                    onClick={handleNext}
                    className="w-full mt-6 py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                >
                    {step === 3 ? 'Complete Setup' : 'Continue'}
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default VehicleSetup;
