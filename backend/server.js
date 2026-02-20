require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* ===========================
   CONNECT TO ATLAS
=========================== */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch(err => console.log("Mongo Error:", err));

/* ===========================
   SAFE MODEL CREATION
=========================== */
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

// Prevent model overwrite error
const User =
  mongoose.models.User || mongoose.model("User", userSchema);

/* ===========================
   SEARCH ROUTE
=========================== */
app.get("/search", async (req, res) => {
  try {
    const query = req.query.q || "";

    const users = await User.find({
      name: { $regex: query, $options: "i" },
    });

    res.json(users);
  } catch (error) {
    console.log("Search Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/* ===========================
   SERVER
=========================== */
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});