const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
    name: String,
    quantity: Number
});

const orderSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    restaurant_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Restaurant"
    },
    items: [orderItemSchema],
    status: {
        type: String,
        enum: ["placed", "accepted", "preparing", "out_for_delivery", "delivered"],
        default: "placed"
    },
    total: Number,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Order", orderSchema);