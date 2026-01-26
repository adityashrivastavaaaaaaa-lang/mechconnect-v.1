import React, { useState } from 'react';
import { Bell, Shield, Database, Zap, Mail, Globe } from 'lucide-react';
import GlassCard from '@mechconnect/shared/components/GlassCard';

const Settings = () => {
    const [notifications, setNotifications] = useState({
        newJobs: true,
        lowInventory: true,
        partnerOnline: false,
        dailyReport: true,
    });

    const [systemConfig, setSystemConfig] = useState({
        autoAssign: true,
        surgeEnabled: true,
        maintenanceMode: false,
    });

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-white mb-6">System Settings</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Notifications */}
                <GlassCard>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                            <Bell className="text-blue-500" size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white">Notifications</h2>
                    </div>
                    <div className="space-y-3">
                        {Object.entries(notifications).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between bg-white/5 rounded-xl p-3">
                                <span className="text-white font-medium capitalize">
                                    {key.replace(/([A-Z])/g, ' $1').trim()}
                                </span>
                                <button
                                    onClick={() => setNotifications({ ...notifications, [key]: !value })}
                                    className={`w-12 h-6 rounded-full transition-colors ${value ? 'bg-success' : 'bg-slate-600'
                                        }`}
                                >
                                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-1'
                                        }`} />
                                </button>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* System Configuration */}
                <GlassCard>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                            <Zap className="text-purple-500" size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white">System Configuration</h2>
                    </div>
                    <div className="space-y-3">
                        {Object.entries(systemConfig).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between bg-white/5 rounded-xl p-3">
                                <span className="text-white font-medium capitalize">
                                    {key.replace(/([A-Z])/g, ' $1').trim()}
                                </span>
                                <button
                                    onClick={() => setSystemConfig({ ...systemConfig, [key]: !value })}
                                    className={`w-12 h-6 rounded-full transition-colors ${value ? 'bg-success' : 'bg-slate-600'
                                        }`}
                                >
                                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-1'
                                        }`} />
                                </button>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* Security */}
                <GlassCard>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
                            <Shield className="text-red-500" size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white">Security</h2>
                    </div>
                    <div className="space-y-3">
                        <button className="w-full text-left bg-white/5 rounded-xl p-3 hover:bg-white/10 transition-colors">
                            <p className="font-bold text-white mb-1">Change Password</p>
                            <p className="text-xs text-slate-400">Update your admin password</p>
                        </button>
                        <button className="w-full text-left bg-white/5 rounded-xl p-3 hover:bg-white/10 transition-colors">
                            <p className="font-bold text-white mb-1">Two-Factor Authentication</p>
                            <p className="text-xs text-slate-400">Enable 2FA for extra security</p>
                        </button>
                        <button className="w-full text-left bg-white/5 rounded-xl p-3 hover:bg-white/10 transition-colors">
                            <p className="font-bold text-white mb-1">Session Management</p>
                            <p className="text-xs text-slate-400">View and manage active sessions</p>
                        </button>
                    </div>
                </GlassCard>

                {/* Database */}
                <GlassCard>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                            <Database className="text-green-500" size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white">Database & Backup</h2>
                    </div>
                    <div className="space-y-3">
                        <div className="bg-white/5 rounded-xl p-3">
                            <p className="text-slate-400 text-xs uppercase font-bold mb-1">Last Backup</p>
                            <p className="font-bold text-white">2 hours ago</p>
                        </div>
                        <button className="w-full bg-success text-white py-3 rounded-xl font-bold hover:bg-green-600 transition-colors">
                            Backup Now
                        </button>
                        <button className="w-full bg-white/5 text-white py-3 rounded-xl font-bold hover:bg-white/10 transition-colors">
                            Export Data
                        </button>
                    </div>
                </GlassCard>

                {/* Email Configuration */}
                <GlassCard>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                            <Mail className="text-cyan-500" size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white">Email Configuration</h2>
                    </div>
                    <div className="space-y-3">
                        <div className="bg-white/5 rounded-xl p-3">
                            <label className="text-xs text-slate-400 uppercase font-bold">SMTP Server</label>
                            <input
                                type="text"
                                defaultValue="smtp.gmail.com"
                                className="w-full bg-transparent border-none outline-none text-white mt-1"
                            />
                        </div>
                        <div className="bg-white/5 rounded-xl p-3">
                            <label className="text-xs text-slate-400 uppercase font-bold">From Email</label>
                            <input
                                type="email"
                                defaultValue="noreply@mechconnect.com"
                                className="w-full bg-transparent border-none outline-none text-white mt-1"
                            />
                        </div>
                        <button className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors">
                            Save Changes
                        </button>
                    </div>
                </GlassCard>

                {/* API Configuration */}
                <GlassCard>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                            <Globe className="text-orange-500" size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white">API & Integrations</h2>
                    </div>
                    <div className="space-y-3">
                        <div className="bg-white/5 rounded-xl p-3">
                            <p className="text-slate-400 text-xs uppercase font-bold mb-1">API Key</p>
                            <div className="flex items-center gap-2">
                                <code className="flex-1 font-mono text-sm text-white">sk_live_***************</code>
                                <button className="text-primary text-xs font-bold">Regenerate</button>
                            </div>
                        </div>
                        <div className="bg-white/5 rounded-xl p-3">
                            <p className="text-slate-400 text-xs uppercase font-bold mb-1">Webhook URL</p>
                            <input
                                type="text"
                                defaultValue="https://api.mechconnect.com/webhook"
                                className="w-full bg-transparent border-none outline-none text-white mt-1 text-sm"
                            />
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Settings;
