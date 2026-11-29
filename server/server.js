
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const ticketRoutes = require("./routes/ticketRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check (does not require MongoDB)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Qevora Helpdesk API",
  });
});

// MongoDB connection cache
let dbConnectionPromise = null;

const ensureDBConnection = async (req, res, next) => {
  try {
    if (!dbConnectionPromise) {
      dbConnectionPromise = connectDB().catch((error) => {
        dbConnectionPromise = null;
        throw error;
      });
    }

    await dbConnectionPromise;
    return next();
  } catch (error) {
    console.error("Database connection error:", error.message);

    return res.status(503).json({
      success: false,
      message: "Database connection unavailable. Please try again later.",
    });
  }
};

// API Routes
app.use("/api/tickets", ensureDBConnection, ticketRoutes);
app.use("/api/auth", ensureDBConnection, authRoutes);

// Start server locally
const PORT = process.env.PORT || 3001;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Qevora API running on port ${PORT}`);
  });
}

// Export Express app for Vercel
module.exports = app;
