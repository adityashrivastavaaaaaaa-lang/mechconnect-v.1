import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Star } from 'lucide-react';

const Payment = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { jobDetails } = location.state || {};

    const [selectedMethod, setSelectedMethod] = useState('cash');
    const [processing, setProcessing] = useState(false);

    const paymentMethods = [
        { id: 'cash', name: 'Cash on Service', icon: '💵', desc: 'Pay after service completion' },
        { id: 'upi', name: 'UPI', icon: '📱', desc: 'Google Pay, PhonePe, Paytm' },
        { id: 'wallet', name: 'Wallet', icon: '💰', desc: 'Balance: ₹1,250' },
        { id: 'card', name: 'Credit/Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
    ];

    const handlePayment = () => {
        setProcessing(true);

        setTimeout(() => {
            setProcessing(false);
            navigate('/rating', {
                state: { jobDetails: { ...jobDetails, paymentMethod: selectedMethod } }
            });
        }, 2000);
    };

    const totalAmount = jobDetails?.totalAmount || 599;

    return (
        <div className="min-h-screen bg-white pb-24">
            {/* Header */}
            <div className="bg-gradient-to-br from-primary to-blue-600 text-white p-6 rounded-b-3xl">
                <div className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle size={32} />
                    </div>
                    <h1 className="text-2xl font-bold mb-1">Service Completed!</h1>
                    <p className="text-blue-100 text-sm">Please complete payment to finish</p>
                </div>
            </div>

            {/* Amount Card */}
            <div className="p-6">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6 mb-6">
                    <p className="text-sm text-green-700 font-bold uppercase mb-1">Total Amount</p>
                    <p className="text-4xl font-bold text-green-900">₹{totalAmount}</p>
                    <p className="text-xs text-green-600 mt-1">Including GST</p>
                </div>

                {/* Payment Methods */}
                <h2 className="text-lg font-bold text-gray-900 mb-4">Select Payment Method</h2>
                <div className="space-y-3 mb-6">
                    {paymentMethods.map((method) => (
                        <motion.div
                            key={method.id}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedMethod(method.id)}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedMethod === method.id
                                ? 'border-primary bg-blue-50'
                                : 'border-gray-200 bg-white hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="text-3xl">{method.icon}</div>
                                <div className="flex-1">
                                    <p className="font-bold text-gray-900">{method.name}</p>
                                    <p className="text-xs text-gray-500">{method.desc}</p>
                                </div>
                                {selectedMethod === method.id && (
                                    <CheckCircle className="text-primary" size={24} fill="currentColor" />
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Service Summary */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <h3 className="font-bold text-gray-900 mb-3">Service Summary</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Service</span>
                            <span className="font-bold text-gray-900">{jobDetails?.serviceName || 'Flat Tyre Repair'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Partner</span>
                            <span className="font-bold text-gray-900">{jobDetails?.partnerName || 'Rajesh Kumar'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Duration</span>
                            <span className="font-bold text-gray-900">{jobDetails?.duration || '25 mins'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pay Button */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100">
                <button
                    onClick={handlePayment}
                    disabled={processing}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                    {processing ? (
                        <>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            Processing...
                        </>
                    ) : (
                        <>Pay ₹{totalAmount}</>
                    )}
                </button>
            </div>
        </div>
    );
};

export default Payment;
