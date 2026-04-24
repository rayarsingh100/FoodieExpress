const express = require("express");
const router = express.Router();
const User = require("../models/User");

// CREATE OR RETURN EXISTING USER
router.post("/create", async (req, res) => {
  try {
    const { name, email, phone, addresses } = req.body;

    let user = await User.findOne({
      $or: [{ email: email.trim().toLowerCase() }, { phone: phone.trim() }],
    });

    // ✅ If user exists → return it instead of error
    if (user) {
      return res.json(user);
    }

    user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      addresses,
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
