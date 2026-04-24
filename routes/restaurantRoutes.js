const express = require("express");
const router = express.Router();
const Restaurant = require("../models/Restaurant");

router.post("/create", async (req, res) => {
    try {
        const { name, location } = req.body;

        const existingRestaurant = await Restaurant.findOne({
            name: name.trim(),
            location: location.trim()
        });

        if (existingRestaurant) {
            return res.status(400).json({
                error: "Restaurant already exists"
            });
        }

        const restaurant = await Restaurant.create({
            ...req.body,
            name: name.trim(),
            location: location.trim()
        });

        res.json(restaurant);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/", async (req, res) => {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
});

router.get("/:id/menu", async (req, res) => {
    const restaurant = await Restaurant.findById(req.params.id);
    res.json(restaurant.menu);
});

// 🔥 SEED DATA (for testing)
router.get("/seed", async (req, res) => {
    try {
        await Restaurant.deleteMany();

        const data = await Restaurant.insertMany([
          {
            name: "Pizza Hut",
            location: "Manipal",
            menu: [
              { name: "Veg Pizza", price: 200, type: "veg" },
              { name: "Cheese Burst", price: 250, type: "veg" },
              { name: "Paneer Pizza", price: 280, type: "veg" },
              { name: "Chicken Pizza", price: 320, type: "non-veg" },
              { name: "Pepperoni Pizza", price: 350, type: "non-veg" },
              { name: "Garlic Bread", price: 120, type: "veg" },
              { name: "Chicken Wings", price: 220, type: "non-veg" },
              { name: "Cold Drink", price: 60, type: "veg" },
            ],
          },

          // 🍔 2. Burger King
          {
            name: "Burger King",
            location: "Udupi",
            menu: [
              { name: "Veg Burger", price: 120, type: "veg" },
              { name: "Cheese Burger", price: 150, type: "veg" },
              { name: "Paneer Burger", price: 170, type: "veg" },
              { name: "Chicken Burger", price: 180, type: "non-veg" },
              { name: "Chicken Whopper", price: 220, type: "non-veg" },
              { name: "French Fries", price: 100, type: "veg" },
              { name: "Chicken Nuggets", price: 190, type: "non-veg" },
              { name: "Milkshake", price: 130, type: "veg" },
            ],
          },

          // 🍗 3. KFC
          {
            name: "KFC",
            location: "Manipal",
            menu: [
              { name: "Zinger Burger", price: 200, type: "non-veg" },
              { name: "Hot Wings", price: 180, type: "non-veg" },
              { name: "Chicken Bucket", price: 450, type: "non-veg" },
              { name: "Popcorn Chicken", price: 160, type: "non-veg" },
              { name: "Veg Zinger", price: 170, type: "veg" },
              { name: "Fries", price: 100, type: "veg" },
              { name: "Pepsi", price: 60, type: "veg" },
              { name: "Chicken Roll", price: 190, type: "non-veg" },
            ],
          },

          // 🥗 4. Fresh Bites
          {
            name: "Fresh Bites",
            location: "Udupi",
            menu: [
              { name: "Veg Salad", price: 120, type: "veg" },
              { name: "Fruit Bowl", price: 150, type: "veg" },
              { name: "Paneer Wrap", price: 180, type: "veg" },
              { name: "Veg Sandwich", price: 130, type: "veg" },
              { name: "Chicken Salad", price: 200, type: "non-veg" },
              { name: "Grilled Chicken Wrap", price: 220, type: "non-veg" },
              { name: "Smoothie", price: 140, type: "veg" },
              { name: "Cold Coffee", price: 120, type: "veg" },
            ],
          },
          // 🍜 5. Chinese Wok
          {
            name: "Chinese Wok",
            location: "Manipal",
            menu: [
              { name: "Veg Noodles", price: 140, type: "veg" },
              { name: "Hakka Noodles", price: 160, type: "veg" },
              { name: "Schezwan Noodles", price: 170, type: "veg" },
              { name: "Chicken Noodles", price: 190, type: "non-veg" },
              { name: "Fried Rice", price: 150, type: "veg" },
              { name: "Chicken Fried Rice", price: 200, type: "non-veg" },
              { name: "Spring Rolls", price: 120, type: "veg" },
              { name: "Manchurian", price: 160, type: "veg" },
            ],
          },

          // 🍛 6. Spice Garden
          {
            name: "Spice Garden",
            location: "Udupi",
            menu: [
              { name: "Veg Thali", price: 180, type: "veg" },
              { name: "Paneer Butter Masala", price: 220, type: "veg" },
              { name: "Dal Tadka", price: 160, type: "veg" },
              { name: "Butter Naan", price: 40, type: "veg" },
              { name: "Chicken Curry", price: 260, type: "non-veg" },
              { name: "Chicken Biryani", price: 280, type: "non-veg" },
              { name: "Jeera Rice", price: 140, type: "veg" },
              { name: "Lassi", price: 90, type: "veg" },
            ],
          },
        ]);

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;