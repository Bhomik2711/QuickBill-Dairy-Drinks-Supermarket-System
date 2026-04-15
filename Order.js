const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    items: {
        type: String, // Storing as string for simplicity as per original, can be improved to Array of Objects later
        required: true
    },
    total: {
        type: Number,
        required: true
    },
    method: {
        type: String,
        enum: ['Cash', 'Online'],
        required: true
    },
    date: {
        type: String, // Keeping as string to match frontend format, consider Date type for better query capability
        default: () => new Date().toLocaleString('en-IN')
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Order', OrderSchema);
