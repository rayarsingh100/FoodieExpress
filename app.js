require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const { connectRedis } = require("./config/redis");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB and Redis
connectDB();
connectRedis();

// Test route
app.get("/", (req, res) => {
    res.send("Food Delivery API Running 🚀");
});

// Import model
const Restaurant = require("./models/Restaurant");

// Test restaurant route
app.get("/test", async (req, res) => {
    try {
        const restaurants = await Restaurant.find();
        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// Import routes
const userRoutes = require("./routes/userRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Use routes
app.use("/user", userRoutes);
app.use("/restaurant", restaurantRoutes);
app.use("/order", orderRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});