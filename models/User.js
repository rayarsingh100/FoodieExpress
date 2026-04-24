const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
    city: String,
    pincode: Number
});

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    addresses: [addressSchema]
});

module.exports = mongoose.model("User", userSchema);