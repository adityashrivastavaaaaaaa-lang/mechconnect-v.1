import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Share2, Home, Calendar } from 'lucide-react';

const Invoice = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { jobDetails } = location.state || {};

    const invoiceData = {
        invoiceNumber: `INV-${Date.now().toString().slice(-8)}`,
        date: new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }),
        serviceName: jobDetails?.serviceName || 'Flat Tyre Repair',
        partnerName: jobDetails?.partnerName || 'Rajesh Kumar',
        partnerPhone: '+91 98765 43210',
        vehicleNumber: 'HR26DQ5555',
        baseAmount: jobDetails?.baseAmount || 499,
        gst: jobDetails?.gst || 90,
        tip: jobDetails?.tip || 0,
        totalAmount: jobDetails?.totalAmount || 589,
        paymentMethod: jobDetails?.paymentMethod || 'cash',
        rating: jobDetails?.rating || 5,
    };

    const handleDownload = () => {
        alert('Invoice downloaded to your device');
    };

    const handleShare = () => {
        alert('Invoice shared successfully');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Success Header */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                    <CheckCircle size={48} />
                </motion.div>
                <h1 className="text-2xl font-bold mb-1">Service Completed!</h1>
                <p className="text-green-100 text-sm">Thank you for choosing MechConnect</p>
            </div>

            {/* Invoice Card */}
            <div className="p-6">
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                    {/* Header */}
                    <div className="border-b border-gray-100 pb-4 mb-4">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">MechConnect</h2>
                                <p className="text-xs text-gray-500">On-Demand Bike Services</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 uppercase font-bold">Invoice</p>
                                <p className="text-sm font-bold text-gray-900">{invoiceData.invoiceNumber}</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500">Date: {invoiceData.date}</p>
                    </div>

                    {/* Service Details */}
                    <div className="mb-4">
                        <h3 className="text-sm font-bold text-gray-700 uppercase mb-3">Service Details</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Service</span>
                                <span className="font-bold text-gray-900">{invoiceData.serviceName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Vehicle</span>
                                <span className="font-bold text-gray-900">{invoiceData.vehicleNumber}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Partner</span>
                                <span className="font-bold text-gray-900">{invoiceData.partnerName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Contact</span>
                                <span className="font-bold text-gray-900">{invoiceData.partnerPhone}</span>
                            </div>
                        </div>
                    </div>

                    {/* Payment Breakdown */}
                    <div className="border-t border-gray-100 pt-4 mb-4">
                        <h3 className="text-sm font-bold text-gray-700 uppercase mb-3">Payment Breakdown</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Base Charge</span>
                                <span className="font-bold text-gray-900">₹{invoiceData.baseAmount}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">GST (18%)</span>
                                <span className="font-bold text-gray-900">₹{invoiceData.gst}</span>
                            </div>
                            {invoiceData.tip > 0 && (
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Tip</span>
                                    <span className="font-bold text-green-600">₹{invoiceData.tip}</span>
                                </div>
                            )}
                            <div className="flex justify-between pt-2 border-t border-gray-100">
                                <span className="font-bold text-gray-900">Total Paid</span>
                                <span className="text-xl font-bold text-green-600">₹{invoiceData.totalAmount + invoiceData.tip}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Payment Method</span>
                                <span className="font-bold text-gray-900 capitalize">{invoiceData.paymentMethod}</span>
                            </div>
                        </div>
                    </div>

                    {/* Rating */}
                    {invoiceData.rating > 0 && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                            <p className="text-xs text-yellow-700 font-bold mb-1">Your Rating</p>
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={i < invoiceData.rating ? 'text-yellow-400' : 'text-gray-300'}>
                                        ⭐
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <button
                        onClick={handleDownload}
                        className="py-3 bg-white border-2 border-primary text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors"
                    >
                        <Download size={20} />
                        Download
                    </button>
                    <button
                        onClick={handleShare}
                        className="py-3 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
                    >
                        <Share2 size={20} />
                        Share
                    </button>
                </div>

                {/* Navigation */}
                <div className="space-y-3">
                    <button
                        onClick={() => navigate('/')}
                        className="w-full py-4 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors"
                    >
                        <Home size={20} />
                        Back to Home
                    </button>
                    <button
                        onClick={() => navigate('/history')}
                        className="w-full py-3 text-gray-600 font-bold flex items-center justify-center gap-2 hover:text-gray-900 transition-colors"
                    >
                        <Calendar size={20} />
                        View Job History
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Invoice;
