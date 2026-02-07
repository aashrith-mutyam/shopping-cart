require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use(require("./routes/userRoutes"));
app.use(require("./routes/itemRoutes"));
app.use(require("./routes/cartRoutes"));
app.use(require("./routes/orderRoutes"));

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection FAILED ❌");
    console.error(err);
  }
}

startServer();
