// app.js
const express = require("express");
const connectDB = require("./config/db");

require("dotenv").config();

const app = express();
app.use(express.json());

connectDB();

app.use("/api", require("./routes"));

app.listen(3000, () => console.log("Server running"));