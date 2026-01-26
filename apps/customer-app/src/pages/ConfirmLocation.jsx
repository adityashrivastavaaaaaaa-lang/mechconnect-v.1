import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MapPin, Navigation, Check } from 'lucide-react';

const ConfirmLocation = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const service = location.state?.service;

    const [address, setAddress] = useState({
        line1: 'Sector 29',
        line2: 'Gurgaon, Haryana 122001',
        lat: 28.4595,
        lng: 77.0266
    });

    const handleConfirm = () => {
        navigate('/booking/price', {
            state: { service, location: address }
        });
    };

    return (
        <div className="h-screen flex flex-col bg-slate-50">
            {/* Map Area (Simulated) */}
            <div className="flex-1 relative bg-gradient-to-br from-blue-100 to-blue-50">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <MapPin size={48} className="text-primary mx-auto mb-2" />
                        <p className="text-slate-600 font-bold">Map Integration</p>
                        <p className="text-xs text-slate-400">Google Maps / Mapbox</p>
                    </div>
                </div>

                {/* Center Pin */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <MapPin size={40} className="text-danger drop-shadow-lg" fill="currentColor" />
                </div>

                {/* Current Location Button */}
                <button className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <Navigation size={20} className="text-primary" />
                </button>
            </div>

            {/* Bottom Card */}
            <div className="bg-white rounded-t-3xl shadow-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-primary" size={20} />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-slate-800 mb-1">Service Location</h3>
                        <p className="text-slate-600 text-sm">{address.line1}</p>
                        <p className="text-slate-400 text-xs">{address.line2}</p>
                    </div>
                    <button className="text-primary text-sm font-bold">Change</button>
                </div>

                {service && (
                    <div className="bg-surface p-3 rounded-xl mb-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold">Selected Service</p>
                            <p className="font-bold text-slate-800">{service.name}</p>
                        </div>
                        <p className="text-lg font-bold text-primary">₹{service.price}</p>
                    </div>
                )}

                <button
                    onClick={handleConfirm}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                    <Check size={20} /> Confirm Location
                </button>
            </div>
        </div>
    );
};

export default ConfirmLocation;
