import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, MessageSquare, ThumbsUp, Share2, Users, Search, Edit3 } from 'lucide-react';

const Community = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('feed');

    const posts = [
        {
            id: 1,
            user: 'Rahul Kumar',
            avatar: 'RK',
            time: '2 hours ago',
            content: 'Just completed a 500km ride from Bangalore to Coorg! The roads are amazing right now. Anyone planning a trip this weekend?',
            likes: 124,
            comments: 45,
            image: null,
            tag: 'Discussion'
        },
        {
            id: 2,
            user: 'Priya Singh',
            avatar: 'PS',
            time: '5 hours ago',
            content: 'Does anyone know a good mechanic for Royal Enfield Classic 350 near Indiranagar? My bike is making a weird noise.',
            likes: 32,
            comments: 18,
            image: null,
            tag: 'Help'
        },
        {
            id: 3,
            user: 'Amit Verma',
            avatar: 'AV',
            time: '1 day ago',
            content: 'Selling my riding gear. JACKET + GLOVES. Used only twice. DM for price.',
            likes: 56,
            comments: 12,
            image: null,
            tag: 'Marketplace'
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-white sticky top-0 z-10 shadow-sm">
                <div className="p-4 flex items-center justify-between">
                    <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full">
                        <ChevronLeft size={24} className="text-slate-700" />
                    </button>
                    <h1 className="text-lg font-bold text-slate-800">Rider Community</h1>
                    <button className="p-2 hover:bg-slate-100 rounded-full">
                        <Search size={24} className="text-slate-700" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex px-4 border-b border-slate-100 overflow-x-auto hide-scrollbar">
                    {['Following', 'Trending', 'Nearby', 'Events'].map((tab) => (
                        <button
                            key={tab}
                            className={`px-4 py-3 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${tab === 'Trending' ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Create Post FAB */}
            <button className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-primary to-blue-600 rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center text-white z-20 active:scale-90 transition-transform">
                <Edit3 size={24} />
            </button>

            <div className="p-4 space-y-4">
                {/* Welcome Card */}
                <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
                    <h2 className="text-xl font-bold mb-2">Join the Club! 🏍️</h2>
                    <p className="opacity-90 text-sm mb-4">Connect with 50,000+ riders, join events, and share your journey.</p>
                    <button className="bg-white text-indigo-600 px-4 py-2 rounded-xl text-sm font-bold shadow-md active:scale-95 transition-transform">
                        Find Groups
                    </button>
                </div>

                {/* Posts */}
                {posts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600">
                                    {post.avatar}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-sm">{post.user}</h4>
                                    <p className="text-xs text-slate-500">{post.time}</p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-600">
                                {post.tag}
                            </span>
                        </div>

                        <p className="text-slate-700 text-sm leading-relaxed mb-4">
                            {post.content}
                        </p>

                        <div className="flex items-center gap-6 border-t border-slate-50 pt-4">
                            <button className="flex items-center gap-2 text-slate-500 hover:text-red-500 transition-colors">
                                <ThumbsUp size={18} />
                                <span className="text-xs font-bold">{post.likes}</span>
                            </button>
                            <button className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors">
                                <MessageSquare size={18} />
                                <span className="text-xs font-bold">{post.comments}</span>
                            </button>
                            <button className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors">
                                <Share2 size={18} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Community;
