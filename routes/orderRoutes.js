const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const { client } = require("../config/redis");

// 🟢 ANALYTICS (KEEP THESE AT TOP)
router.get("/analytics/revenue", async (req, res) => {
    try {
        const data = await Order.aggregate([
            {
                $group: {
                    _id: "$restaurant_id",
                    totalRevenue: { $sum: "$total" }
                }
            }
        ]);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/analytics/top-item", async (req, res) => {
    try {
        const data = await Order.aggregate([
            { $unwind: "$items" },
            {
                $group: {
                    _id: "$items.name",
                    count: { $sum: "$items.quantity" }
                }
            },
            { $sort: { count: -1 } },
            { $limit: 1 }
        ]);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🔴 PLACE ORDER (WITH RATE LIMIT + QUEUE)
router.post("/place", async (req, res) => {
    try {
        const key = `user:${req.body.user_id}:orders`;

        const count = await client.incr(key);

        if (count === 1) {
            await client.expire(key, 3600);
        }

        if (count > 5) {
            return res.status(429).json({ error: "Too many orders. Try later." });
        }

        const order = await Order.create(req.body);

        await client.hSet(
            `order:${order._id}`,
            "status", "placed",
            "user", order.user_id.toString(),
            "restaurant", order.restaurant_id.toString()
        );

        await client.rPush("delivery_queue", order._id.toString());

        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🟣 DASHBOARD
router.get("/dashboard", async (req, res) => {
    try {
        const queueLength = await client.lLen("delivery_queue");
        const activeOrders = await client.keys("order:*");
        const totalOrders = await Order.countDocuments();

        res.json({
            queueLength,
            activeOrders: activeOrders.length,
            totalOrders
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🟢 GET NEXT ORDER (QUEUE)
router.get("/next", async (req, res) => {
    try {
        const orderId = await client.lPop("delivery_queue");

        if (!orderId) {
            return res.json({ message: "No orders in queue" });
        }

        res.json({ nextOrder: orderId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🟡 GET ORDER STATUS
router.get("/:id/status", async (req, res) => {
    try {
        const data = await client.hGetAll(`order:${req.params.id}`);

        if (data && data.status) {
            return res.json({ status: data.status, source: "redis" });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.json({ status: order.status, source: "mongodb" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🔵 UPDATE ORDER STATUS
router.patch("/:id/status", async (req, res) => {
    const { status } = req.body;

    try {
        await client.hSet(`order:${req.params.id}`, "status", status);

        await Order.findByIdAndUpdate(req.params.id, { status });

        if (status === "delivered") {
            await client.del(`order:${req.params.id}`);
        }

        res.json({ message: "Status updated", newStatus: status });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;