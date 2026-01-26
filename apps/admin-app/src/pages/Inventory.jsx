import React, { useState } from 'react';
import GlassCard from '@mechconnect/shared/components/GlassCard';
import { Search, Plus, AlertTriangle } from 'lucide-react';

const Inventory = () => {
    // Mock Inventory Data
    const [items, setItems] = useState([
        { id: 1, name: 'Engine Oil 10W-40', category: 'FLUID', stock: 45, unit: 'L', threshold: 10, price: 450 },
        { id: 2, name: 'Brake Pads (Disc)', category: 'PART', stock: 4, unit: 'pcs', threshold: 5, price: 850 },
        { id: 3, name: 'Spark Plug', category: 'PART', stock: 120, unit: 'pcs', threshold: 20, price: 150 },
    ]);

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-white">Inventory Management</h1>
                <button className="bg-action text-white px-4 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600">
                    <Plus size={20} /> Add Item
                </button>
            </div>

            <GlassCard className="mb-6">
                <div className="flex items-center bg-black/20 p-3 rounded-lg border border-white/10">
                    <Search className="text-slate-400 mr-3" />
                    <input
                        placeholder="Search parts, fluids, or SKU..."
                        className="bg-transparent border-none outline-none text-white w-full placeholder:text-slate-500"
                    />
                </div>
            </GlassCard>

            <GlassCard className="p-0 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-white/5 text-slate-400 uppercase text-xs font-bold">
                        <tr>
                            <th className="p-4 border-b border-white/10">Item Name</th>
                            <th className="p-4 border-b border-white/10">Category</th>
                            <th className="p-4 border-b border-white/10">Stock Level</th>
                            <th className="p-4 border-b border-white/10">Price (Unit)</th>
                            <th className="p-4 border-b border-white/10">Status</th>
                            <th className="p-4 border-b border-white/10 pl-8">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-300">
                        {items.map(item => (
                            <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="p-4 font-medium text-white">{item.name}</td>
                                <td className="p-4">
                                    <span className="px-2 py-1 rounded text-xs font-bold bg-slate-700 text-slate-300">
                                        {item.category}
                                    </span>
                                </td>
                                <td className="p-4 font-bold">
                                    {item.stock} {item.unit}
                                </td>
                                <td className="p-4">₹{item.price}</td>
                                <td className="p-4">
                                    {item.stock <= item.threshold ? (
                                        <div className="flex items-center gap-2 text-red-400 font-bold text-xs">
                                            <AlertTriangle size={14} /> LOW STOCK
                                        </div>
                                    ) : (
                                        <span className="text-green-500 font-bold text-xs">IN STOCK</span>
                                    )}
                                </td>
                                <td className="p-4">
                                    <button className="text-blue-400 font-bold text-sm hover:underline">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </GlassCard>
        </div>
    );
};

export default Inventory;
