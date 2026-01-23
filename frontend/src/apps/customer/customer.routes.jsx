import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import BluetoothConnect from './pages/BluetoothConnect';
import Community from './pages/Community';
import JobHistory from './pages/JobHistory';
import Profile from './pages/Profile';
import Login from './pages/auth/Login';
import OTPVerify from './pages/auth/OTPVerify';
import VehicleSetup from './pages/auth/VehicleSetup';
import ServiceGrid from './pages/ServiceGrid';
import ConfirmLocation from './pages/ConfirmLocation';
import PricePreview from './pages/PricePreview';
import SearchingPartner from './pages/SearchingPartner';
import LiveTracking from './pages/LiveTracking';
import SOS from './pages/SOS';
import Payment from './pages/Payment';
import Rating from './pages/Rating';
import Invoice from './pages/Invoice';

const CustomerRoutes = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/history" element={<JobHistory />} />
                <Route path="/profile" element={<Profile />} />

                {/* Auth Routes */}
                <Route path="/auth/login" element={<Login />} />
                <Route path="/auth/verify" element={<OTPVerify />} />
                <Route path="/auth/setup" element={<VehicleSetup />} />

                {/* Booking Flow */}
                <Route path="/booking/services" element={<ServiceGrid />} />
                <Route path="/booking/confirm" element={<ConfirmLocation />} />
                <Route path="/booking/price" element={<PricePreview />} />
                <Route path="/booking/searching" element={<SearchingPartner />} />

                {/* Job Flow */}
                <Route path="/tracking" element={<LiveTracking />} />
                <Route path="/sos" element={<SOS />} />

                {/* Completion Flow */}
                <Route path="/payment" element={<Payment />} />
                <Route path="/rating" element={<Rating />} />
                <Route path="/invoice" element={<Invoice />} />

                {/* Rider Features */}
                <Route path="/bluetooth" element={<BluetoothConnect />} />
                <Route path="/community" element={<Community />} />
            </Routes>
        </div>
    );
};

export default CustomerRoutes;
