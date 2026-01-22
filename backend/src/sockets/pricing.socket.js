const Pricing = require('../models/Pricing.model');

module.exports = (io, socket) => {
    // Admin Updates Price
    socket.on('admin_update_price', async (data) => {
        try {
            const { serviceName, newPrice, isSurgeActive, surgeMultiplier } = data;

            const updated = await Pricing.findOneAndUpdate(
                { serviceName },
                { basePrice: newPrice, isSurgeActive, surgeMultiplier },
                { upsert: true, new: true }
            );

            // Broadcast to ALL connected clients (Customers/Partners)
            io.emit('price_updated', updated);
            console.log(`💸 Price Updated for ${serviceName}: ₹${newPrice} (Surge: ${isSurgeActive})`);
        } catch (err) {
            console.error(err);
        }
    });
};
