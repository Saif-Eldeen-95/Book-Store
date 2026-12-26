const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const reportRoutes = require("./routes/reportRoutes");
require("dotenv").config();

const db = require("./config/db");
const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reports", reportRoutes);
// Basic test route
app.get("/", (req, res) => {
    res.send("Book-Store Backend is running!");
});

// Database connection test
app.get("/api/health", async (req, res) => {
    try {
        const [result] = await db.query("SELECT 1 AS connected");

        res.json({
            server: "Running",
            database: result[0].connected === 1 ? "Connected" : "Disconnected"
        });
    } catch (error) {
        res.status(500).json({
            server: "Running",
            database: "Disconnected",
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Book-Store server running on port ${PORT}`);
});