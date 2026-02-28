const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorMiddleware");

connectDB();

const app = express();

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "*", // allow all temporarily (we will secure later)
  })
);

// Routes
app.use("/api/tasks", taskRoutes);

// Health Route (important for deployment)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

// Error Middleware (ALWAYS LAST)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});