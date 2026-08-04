require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const resourceRoutes = require("./routes/resources");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/resources", resourceRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Fallback 404 for unmatched API routes
app.use("/api", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
