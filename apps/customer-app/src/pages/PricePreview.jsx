import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Clock, MapPin, Wrench, ChevronRight } from 'lucide-react';

const PricePreview = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { service, location: serviceLocation } = location.state || {};

    const [breakdown, setBreakdown] = useState({
        basePrice: service?.price || 0,
        distance: 5,
        distanceCharge: 50,
        gst: 0,
        total: 0
    });

    useEffect(() => {
        const gst = (breakdown.basePrice + breakdown.distanceCharge) * 0.18;
        const total = breakdown.basePrice + breakdown.distanceCharge + gst;
        setBreakdown(prev => ({ ...prev, gst, total }));
    }, [breakdown.basePrice, breakdown.distanceCharge]);

    const handleConfirm = () => {
        navigate('/booking/searching', {
            state: { service, location: serviceLocation, price: breakdown.total }
        });
    };

    return (
        <div className="min-h-screen bg-surface p-6 pb-24">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Price Breakdown</h1>

            {/* Service Card */}
            <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                        <Wrench className="text-primary" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-slate-800">{service?.name}</h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock size={12} /> {service?.time}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
                    <MapPin size={16} className="text-slate-400 mt-0.5" />
                    <div>
                        <p className="font-medium">{serviceLocation?.line1}</p>
                        <p className="text-xs text-slate-400">{serviceLocation?.line2}</p>
                    </div>
                </div>
            </div>

            {/* Price Breakdown */}
            <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-3">Cost Details</h3>

                <div className="space-y-2 mb-3 pb-3 border-b border-slate-100">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Base Service Charge</span>
                        <span className="font-bold text-slate-800">₹{breakdown.basePrice}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Distance ({breakdown.distance} km)</span>
                        <span className="font-bold text-slate-800">₹{breakdown.distanceCharge}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-600">GST (18%)</span>
                        <span className="font-bold text-slate-800">₹{breakdown.gst.toFixed(0)}</span>
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800">Total Amount</span>
                    <span className="text-2xl font-bold text-primary">₹{breakdown.total.toFixed(0)}</span>
                </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">Payment Method</p>
                        <p className="font-bold text-slate-800">Cash on Service</p>
                    </div>
                    <ChevronRight className="text-slate-400" />
                </div>
            </div>

            {/* Confirm Button */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-100">
                <button
                    onClick={handleConfirm}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg"
                >
                    Confirm Booking
                </button>
            </div>
        </div>
    );
};

export default PricePreview;
