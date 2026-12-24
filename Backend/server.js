require("dotenv").config();

const express = require("express");
const cors = require("cors");

const trainRoutes = require("./routes/trainRoutes");
const predictionRoutes = require("./routes/predictionRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/trains", trainRoutes);
app.use("/api/prediction", predictionRoutes);

// Health Check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "RailPredict Backend is running"
    });
});

// Test Route
app.get("/api/test-route", (req, res) => {
    res.json({
        success: true,
        message: "Test route works"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`RailPredict Backend running on port ${PORT}`);
});

module.exports = app;