const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    itemName: { type: String, required: true },
    category: { type: String, enum: ['PART', 'FLUID', 'TOOL', 'ACCESSORY'], default: 'PART' },
    quantity: { type: Number, default: 0 },
    unit: { type: String, default: 'pcs' }, // pcs, liters
    sku: { type: String, unique: true },

    price: { type: Number, required: true }, // Selling price
    costPrice: { type: Number }, // Buying price

    lowStockThreshold: { type: Number, default: 5 },

    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
