// routes/itemRoutes.js
const express = require("express");
const Item = require("../models/Item");
const router = express.Router();

router.post("/items", async (req, res) => {
  res.json(await Item.create(req.body));
});

router.get("/items", async (req, res) => {
  res.json(await Item.find());
});

module.exports = router;
