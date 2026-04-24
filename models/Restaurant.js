const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
    name: String,
    price: Number,
    type: {
        type: String,
        enum: ["veg", "non-veg"]
    }
});

const restaurantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    location: {   // ✅ ADD THIS
        type: String,
        required: true,
        trim: true
    },
    menu: [menuItemSchema]
});

// 🔒 Prevent duplicates at DB level
restaurantSchema.index({ name: 1, location: 1 }, { unique: true });

module.exports = mongoose.model("Restaurant", restaurantSchema);