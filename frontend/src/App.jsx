import React from 'react';

const Landing = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-indigo-900 text-white font-sans">
    <h1 className="text-6xl font-bold mb-4 tracking-tight">MechConnect</h1>
    <p className="text-xl text-blue-100 mb-12">India's Premier Roadside Assistance Network</p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-6">
      <a href="/customer/" className="group relative bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white hover:text-blue-900 transition-all duration-300">
        <h2 className="text-2xl font-bold mb-2">Customer App</h2>
        <p className="text-sm opacity-80 group-hover:opacity-100">For vehicle owners needing assistance.</p>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">→</div>
      </a>

      <a href="/partner/" className="group relative bg-slate-900/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-black hover:text-green-400 transition-all duration-300">
        <h2 className="text-2xl font-bold mb-2">Partner App</h2>
        <p className="text-sm opacity-80 group-hover:opacity-100">For mechanics and service providers.</p>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">→</div>
      </a>

      <a href="/admin/" className="group relative bg-gray-800/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-gray-800 hover:text-white transition-all duration-300">
        <h2 className="text-2xl font-bold mb-2">Admin Portal</h2>
        <p className="text-sm opacity-80 group-hover:opacity-100">For system management and analytics.</p>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">→</div>
      </a>
    </div>

    <footer className="absolute bottom-6 text-xs text-blue-200 opacity-60">
      © 2026 MechConnect Inc. All rights reserved.
    </footer>
  </div>
);

export default Landing;
