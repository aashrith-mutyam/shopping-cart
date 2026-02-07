const User = require("../models/User");

module.exports = async (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: "No token" });

  const user = await User.findOne({ token });
  if (!user) return res.status(401).json({ message: "Invalid token" });

  req.user = user;
  next();
};
