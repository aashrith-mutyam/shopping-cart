// routes/cartRoutes.js
const express = require("express");
const Cart = require("../models/Cart");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/carts", auth, async (req, res) => {
  console.log("ADD TO CART BODY:", req.body);
  console.log("USER ID:", req.user._id);

  let cart = await Cart.findOne({ userId: req.user._id });

  if (!cart) {
    cart = await Cart.create({
      userId: req.user._id,
      items: []
    });
  }

  const existingItem = cart.items.find(
    i => i.itemId.toString() === req.body.itemId
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.items.push({
      itemId: req.body.itemId,
      quantity: 1
    });
  }

  await cart.save();
  res.json(cart);
});


router.get("/carts", auth, async (req, res) => {
  console.log("FETCH CART FOR USER:", req.user._id);

  const cart = await Cart.findOne({ userId: req.user._id })
    .populate("items.itemId", "name price");

  if (!cart || cart.items.length === 0) {
    return res.json({ items: [], total: 0 });
  }

  let total = 0;

  const items = cart.items.map(item => {
    const itemTotal = item.itemId.price * item.quantity;
    total += itemTotal;

    return {
      name: item.itemId.name,
      price: item.itemId.price,
      quantity: item.quantity,
      itemTotal
    };
  });

  res.json({ items, total });
});


router.delete("/carts", auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });

  if (!cart) {
    return res.json({ message: "Cart already empty" });
  }

  cart.items = [];
  await cart.save();

  res.json({ message: "Cart cleared" });
});

router.delete("/carts/item/:itemId", auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });

  if (!cart) {
    return res.status(404).json({ message: "Cart not found" });
  }

  const item = cart.items.find(
    i => i.itemId.toString() === req.params.itemId
  );

  if (!item) {
    return res.json({ message: "Item not in cart" });
  }

  item.quantity -= 1;

  if (item.quantity <= 0) {
    cart.items = cart.items.filter(
      i => i.itemId.toString() !== req.params.itemId
    );
  }

  await cart.save();
  res.json({ message: "Item quantity updated" });
});



module.exports = router;
