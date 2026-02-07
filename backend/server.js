require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


mongoose.connect(process.env.MONGO_URL)
    .then(()=>console.log("MongoDB connected"))
    .catch(err=> console.log("MongoDB connection error:", err));

const app = express();

app.use(cors());
app.use(express.json());


app.use(require("./routes/userRoutes"));
app.use(require("./routes/itemRoutes"));
app.use(require("./routes/cartRoutes"));
app.use(require("./routes/orderRoutes"));

app.listen(5000, () => console.log("Server running on 5000"));
