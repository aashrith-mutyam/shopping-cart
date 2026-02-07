const express = require("express");
const User = require("../models/User");

const router = express.Router();

// CREATE USER
router.post("/users", async (req, res) => {
  try {
    const user = await User.create({
      username: req.body.username,
      password: req.body.password
    });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: "Username already exists" });
  }
});


// LIST USERS
router.get("/users", async (req, res) => {
  res.json(await User.find());
});

// LOGIN USER (THIS RETURNS TOKEN)
router.post("/users/login", async (req, res) => {
  console.log("LOGIN HIT");
  console.log("BODY:", req.body);

  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (!user) {
    console.log("USER NOT FOUND");
    return res.status(401).json({ message: "Invalid username/password" });
  }

  const token = "token-" + Date.now();
  user.token = token;
  await user.save();

  console.log("TOKEN SENT:", token);
  res.json({ token });
});

router.post("/users/logout", async (req, res) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(400).json({ message: "No token provided" });
  }

  const user = await User.findOne({ token });

  if (!user) {
    return res.status(400).json({ message: "Invalid token" });
  }

  user.token = null;
  await user.save();

  res.json({ message: "Logged out successfully" });
});


module.exports = router;
