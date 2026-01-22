import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Send } from 'lucide-react';

const Rating = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { jobDetails } = location.state || {};

    const [rating, setRating] = useState(0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [comment, setComment] = useState('');
    const [tip, setTip] = useState(0);
    const [submitting, setSubmitting] = useState(false);

    const tipOptions = [0, 20, 50, 100];

    const handleSubmit = () => {
        if (rating === 0) {
            alert('Please provide a rating');
            return;
        }

        setSubmitting(true);

        setTimeout(() => {
            setSubmitting(false);
            navigate('/invoice', {
                state: {
                    jobDetails: {
                        ...jobDetails,
                        rating,
                        comment,
                        tip
                    }
                }
            });
        }, 1500);
    };

    const partnerName = jobDetails?.partnerName || 'Rajesh Kumar';

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Partner Info */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 text-white text-2xl font-bold">
                        {partnerName.charAt(0)}
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Rate {partnerName}</h2>
                    <p className="text-sm text-gray-600">How was your service experience?</p>
                </div>

                {/* Rating Card */}
                <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
                    {/* Stars */}
                    <div className="flex justify-center gap-2 mb-6">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <motion.button
                                key={star}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onMouseEnter={() => setHoveredRating(star)}
                                onMouseLeave={() => setHoveredRating(0)}
                                onClick={() => setRating(star)}
                                className="focus:outline-none"
                            >
                                <Star
                                    size={40}
                                    className={`transition-colors ${star <= (hoveredRating || rating)
                                        ? 'text-yellow-400 fill-yellow-400'
                                        : 'text-gray-300'
                                        }`}
                                />
                            </motion.button>
                        ))}
                    </div>

                    {/* Rating Text */}
                    {rating > 0 && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center text-sm font-bold text-gray-700 mb-4"
                        >
                            {rating === 5 && '🎉 Excellent!'}
                            {rating === 4 && '😊 Great!'}
                            {rating === 3 && '👍 Good'}
                            {rating === 2 && '😐 Okay'}
                            {rating === 1 && '😞 Poor'}
                        </motion.p>
                    )}

                    {/* Comment */}
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience (optional)"
                        className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                        rows="3"
                    />

                    {/* Tip Section */}
                    {rating >= 4 && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-4 pt-4 border-t border-gray-100"
                        >
                            <p className="text-sm font-bold text-gray-700 mb-3">Add a tip? (Optional)</p>
                            <div className="grid grid-cols-4 gap-2">
                                {tipOptions.map((amount) => (
                                    <button
                                        key={amount}
                                        onClick={() => setTip(amount)}
                                        className={`py-2 rounded-lg font-bold text-sm transition-all ${tip === amount
                                            ? 'bg-primary text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        {amount === 0 ? 'No Tip' : `₹${amount}`}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    onClick={handleSubmit}
                    disabled={submitting || rating === 0}
                    className="w-full py-4 bg-gradient-to-r from-primary to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                    {submitting ? (
                        <>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            Submitting...
                        </>
                    ) : (
                        <>
                            <Send size={20} />
                            Submit Rating
                        </>
                    )}
                </button>

                {/* Skip */}
                <button
                    onClick={() => navigate('/invoice', { state: { jobDetails } })}
                    className="w-full mt-3 text-sm text-gray-500 font-bold hover:text-gray-700"
                >
                    Skip for now
                </button>
            </motion.div>
        </div>
    );
};

export default Rating;
