const express = require("express");

const cors = require("cors");

const urlRoutes = require("./routes/url.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/", urlRoutes);
app.use("/api/auth",authRoutes);

module.exports = app;