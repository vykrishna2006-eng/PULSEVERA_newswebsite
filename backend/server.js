const dns = require("dns");

// Use Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();

// =======================
// Security
// =======================
app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL || "*",
  credentials: true
}));

// =======================
// Rate Limiter
// =======================
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: {
    error: "Too many requests. Please try again later."
  }
});

app.use("/api", limiter);

// =======================
// Body Parser
// =======================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =======================
// Routes
// =======================
app.use("/api/auth", require("./routes/auth"));
app.use("/api/news", require("./routes/news"));
app.use("/api/bookmarks", require("./routes/bookmarks"));
app.use("/api/user", require("./routes/user"));

// =======================
// Health Check
// =======================
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Pulsevera Backend Running"
  });
});

// =======================
// Root Route
// =======================
app.get("/", (req, res) => {
  res.send("✅ Pulsevera Backend is Live");
});

// =======================
// 404
// =======================
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// =======================
// Error Handler
// =======================
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    error: "Internal Server Error"
  });
});

// =======================
// MongoDB Connection
// =======================

const PORT = process.env.PORT || 10000;

console.log("=================================");
console.log("Starting Pulsevera Backend...");
console.log("PORT:", PORT);
console.log("Mongo URI Loaded:", !!process.env.MONGO_URI);
console.log("JWT Loaded:", !!process.env.JWT_SECRET);
console.log("News API Loaded:", !!process.env.NEWS_API_KEY);
console.log("=================================");

mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log("✅ MongoDB Connected");

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });

})
.catch((err) => {

    console.error("❌ MongoDB Connection Failed");
    console.error(err);

    process.exit(1);

});