
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

// CORS Configuration
app.use(cors({
  origin: [
    "https://spentwise-personel-expenses-tracker-three.vercel.app"
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(express.json());

// Connect MongoDB
connectDB();

// Expense API routes
app.use("/api/expenses", expenseRoutes);

// Test API
app.get("/", (req, res) => {
  res.send("SpendWise Backend Server is Running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
