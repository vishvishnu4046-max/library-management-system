require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");
const issueRoutes = require("./routes/issueRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api", bookRoutes);
app.use("/api", issueRoutes);
app.use("/api", dashboardRoutes);

app.get("/", (req, res) => {
    res.send("Library Management System API is Running...");
});

const PORT = process.env.PORT || 1000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});