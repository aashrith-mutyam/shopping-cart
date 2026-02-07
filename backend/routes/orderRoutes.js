// routes/orderRoutes.js
const express = require("express");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/orders", auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) return res.status(400).json({ message: "No cart" });

  const order = await Order.create({
    userId: req.user._id,
    items: cart.items
  });

  await Cart.deleteOne({ userId: req.user._id });
  res.json(order);
});

router.get("/orders", auth, async (req, res) => {
  res.json(await Order.find({ userId: req.user._id }));
});

module.exports = router;
