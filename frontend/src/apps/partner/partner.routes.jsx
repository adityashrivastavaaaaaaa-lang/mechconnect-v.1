import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Earnings from './pages/Earnings';
import KYCStatus from './pages/KYCStatus';
import Login from './pages/auth/Login';
import KYC from './pages/auth/KYC';
import Navigation from './pages/Navigation';
import Arrived from './pages/Arrived';
import StartJob from './pages/StartJob';
import CompleteJob from './pages/CompleteJob';
import JobCompleted from './pages/JobCompleted';

import Landing from './pages/Landing';

const PartnerRoutes = () => {
    return (
        <div className="min-h-screen bg-navy-900">
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/earnings" element={<Earnings />} />
                <Route path="/kyc-status" element={<KYCStatus />} />

                {/* Auth Routes */}
                <Route path="/auth/login" element={<Login />} />
                <Route path="/auth/kyc" element={<KYC />} />

                {/* Job Execution Flow */}
                <Route path="/navigation" element={<Navigation />} />
                <Route path="/arrived" element={<Arrived />} />
                <Route path="/start-job" element={<StartJob />} />
                <Route path="/complete-job" element={<CompleteJob />} />
                <Route path="/job-completed" element={<JobCompleted />} />
            </Routes>
        </div>
    );
};

export default PartnerRoutes;
