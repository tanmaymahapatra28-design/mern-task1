// ===================================================
// server.js — Entry point of our Express backend
// ===================================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // loads .env variables

const productRoutes = require("./routes/productRoutes");

const app = express();

// ── Middleware ──────────────────────────────────────
// cors() lets our React frontend (port 3000) talk to this server (port 5000)
app.use(cors());
// express.json() parses incoming request bodies as JSON
app.use(express.json());

// ── Routes ──────────────────────────────────────────
// All product-related routes live under /api/products
app.use("/api/products", productRoutes);

// Root route — just a health check
app.get("/", (req, res) => {
  res.json({ message: "MERN API is running 🚀" });
});

// ── Connect to MongoDB then start server ────────────
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });