const express = require("express");
const pool = require("./config/database");

const transferRoutes = require("./routes/transfer.routes");
const customerRoutes = require("./routes/customer.routes");

const app = express();

app.use(express.json());

app.get("/health", async (req, res) => {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok" });
});

app.use("/transfers", transferRoutes);
app.use("/customers", customerRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "The requested endpoint was not found."
    });
});

app.use((error, req, res, next) => {
    console.error(error);

    const statusCode = error.statusCode || 500;

    res.status(statusCode).json({
        error: statusCode === 500
            ? "An unexpected server error occurred."
            : error.message
    });
});

module.exports = app;
