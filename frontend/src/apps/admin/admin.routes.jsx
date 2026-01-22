import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Globe, Users, Shield, DollarSign, BarChart2, Settings as SettingsIcon, LayoutDashboard, Package } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import CommandCenter from './pages/CommandCenter';
import Inventory from './pages/Inventory';
import UsersPage from './pages/Users';
import PartnersPage from './pages/Partners';
import PricingLive from './pages/PricingLive';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

import Login from './pages/auth/Login';

const SidebarItem = ({ to, icon: Icon, label }) => {
    const location = useLocation();
    // Improved active check slightly for exact matches or sub-paths
    const isActive = location.pathname === to || (to !== '/dashboard' && location.pathname.startsWith(to));

    return (
        <Link to={to} className={`flex items-center gap-3 w-full p-3 rounded-xl font-semibold transition-all ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-navy-800'}`}>
            <Icon size={20} /> {label}
        </Link>
    );
};

const AdminLayout = () => {
    return (
        <div className="min-h-screen bg-navy-900 flex font-sans text-white">
            <aside className="w-64 bg-navy-sidebar text-white shadow-xl flex flex-col border-r border-navy-700">
                <div className="p-6 border-b border-navy-700">
                    <h1 className="text-2xl font-bold tracking-tight text-white">MechConnect</h1>
                    <p className="text-xs text-text-secondary uppercase tracking-widest mt-1">Admin Portal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                    <SidebarItem to="/command" icon={Globe} label="Command Center" />
                    <SidebarItem to="/pricing" icon={DollarSign} label="Pricing Engine" />
                    <SidebarItem to="/inventory" icon={Package} label="Inventory" />
                    <SidebarItem to="/users" icon={Users} label="Users" />
                    <SidebarItem to="/partners" icon={Shield} label="Partners" />
                    <SidebarItem to="/analytics" icon={BarChart2} label="Analytics" />
                    <SidebarItem to="/settings" icon={SettingsIcon} label="Settings" />
                </nav>
            </aside>
            <main className="flex-1 overflow-auto">
                <header className="bg-navy-800 shadow-sm p-4 sticky top-0 z-10 flex justify-between items-center border-b border-navy-700">
                    <h2 className="font-bold text-white">Dashboard</h2>
                    <div className="flex items-center gap-4">
                        <span className="w-3 h-3 bg-success rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
                        <span className="text-sm font-semibold text-text-secondary">System Operational</span>
                    </div>
                </header>
                <div className="p-0">
                    <Routes>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/command" element={<CommandCenter />} />
                        <Route path="/pricing" element={<PricingLive />} />
                        <Route path="/inventory" element={<Inventory />} />
                        <Route path="/users" element={<UsersPage />} />
                        <Route path="/partners" element={<PartnersPage />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="*" element={<Dashboard />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
};

const AdminRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/*" element={<AdminLayout />} />
        </Routes>
    );
};

export default AdminRoutes;
