import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bluetooth, ChevronLeft, RefreshCw, Smartphone, CheckCircle, XCircle, Battery, Signal } from 'lucide-react';

const BluetoothConnect = () => {
    const navigate = useNavigate();
    const [isScanning, setIsScanning] = useState(true);
    const [devices, setDevices] = useState([]);
    const [connectedDevice, setConnectedDevice] = useState(null);

    useEffect(() => {
        // Mock scanning
        if (isScanning) {
            const timer = setTimeout(() => {
                setDevices([
                    { id: 1, name: 'Royal Enfield Meteor', type: 'Bike', signal: 90 },
                    { id: 2, name: 'Smart Helmet X1', type: 'Accessory', signal: 75 },
                    { id: 3, name: 'JBL Flip 5', type: 'Audio', signal: 60 }
                ]);
                setIsScanning(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [isScanning]);

    const handleConnect = (device) => {
        setConnectedDevice(device);
        // Mock connection success
        setTimeout(() => {
            alert(`Connected to ${device.name}`);
        }, 1000);
    };

    const handleDisconnect = () => {
        setConnectedDevice(null);
    };

    return (
        <div className="min-h-screen bg-slate-50 relative pb-20">
            {/* Header */}
            <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full">
                    <ChevronLeft size={24} className="text-slate-700" />
                </button>
                <h1 className="text-lg font-bold text-slate-800">Bluetooth Connect</h1>
                <div className="w-10" />
            </div>

            <div className="p-6">
                {/* Status Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-3xl p-6 text-white mb-8 shadow-xl ${connectedDevice ? 'bg-gradient-to-br from-green-500 to-emerald-700' : 'bg-gradient-to-br from-blue-600 to-purple-700'
                        }`}
                >
                    <div className="flex items-center justify-between mb-4">
                        <Bluetooth size={32} className={connectedDevice ? 'animate-pulse' : ''} />
                        <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
                            {connectedDevice ? 'Connected' : isScanning ? 'Scanning...' : 'Disconnected'}
                        </span>
                    </div>

                    {connectedDevice ? (
                        <div>
                            <h2 className="text-2xl font-bold mb-1">{connectedDevice.name}</h2>
                            <p className="text-white/80 text-sm mb-4">Device Active & Synced</p>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2 bg-black/20 px-3 py-2 rounded-xl backdrop-blur-sm">
                                    <Battery size={16} />
                                    <span className="text-sm font-bold">85%</span>
                                </div>
                                <div className="flex items-center gap-2 bg-black/20 px-3 py-2 rounded-xl backdrop-blur-sm">
                                    <Signal size={16} />
                                    <span className="text-sm font-bold">Strong</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <h2 className="text-2xl font-bold mb-1">Make your ride smart</h2>
                            <p className="text-white/80 text-sm">Connect to your bike or helmet for real-time diagnostics and controls.</p>
                        </div>
                    )}
                </motion.div>

                {/* Device List */}
                <h3 className="text-slate-900 font-bold mb-4 flex items-center justify-between">
                    <span>Available Devices</span>
                    <button
                        onClick={() => { setIsScanning(true); setDevices([]); }}
                        className="p-2 text-primary hover:bg-blue-50 rounded-full"
                    >
                        <RefreshCw size={20} className={isScanning ? 'animate-spin' : ''} />
                    </button>
                </h3>

                <div className="space-y-3">
                    {isScanning && (
                        <div className="text-center py-10">
                            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-slate-500 text-sm font-medium">Searching for nearby devices...</p>
                        </div>
                    )}

                    {!isScanning && devices.length === 0 && (
                        <div className="text-center py-10 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                            <Smartphone size={40} className="text-slate-300 mx-auto mb-3" />
                            <p className="text-slate-500 font-bold">No devices found</p>
                            <p className="text-slate-400 text-xs mt-1">Make sure your device is in pairing mode</p>
                        </div>
                    )}

                    {devices.map((device, index) => (
                        <motion.button
                            key={device.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => connectedDevice?.id === device.id ? handleDisconnect() : handleConnect(device)}
                            className={`w-full bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group active:scale-95 transition-all ${connectedDevice?.id === device.id ? 'border-green-500 ring-1 ring-green-500' : ''
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${connectedDevice?.id === device.id ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600'
                                    }`}>
                                    {device.type === 'Bike' ? <Smartphone size={24} /> : <Bluetooth size={24} />}
                                </div>
                                <div className="text-left">
                                    <h4 className="font-bold text-slate-800">{device.name}</h4>
                                    <p className="text-xs text-slate-500">{device.type}</p>
                                </div>
                            </div>
                            {connectedDevice?.id === device.id ? (
                                <XCircle className="text-red-500" size={24} />
                            ) : (
                                <ChevronLeft className="text-slate-300 rotate-180 group-hover:text-primary transition-colors" size={24} />
                            )}
                        </motion.button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BluetoothConnect;
