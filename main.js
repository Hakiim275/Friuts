const express = require("express");
const mongoose = require("mongoose");
const connectDB = require('./datebase/Connection');
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/fruits", require("./Routes/fruitRoutes."));
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    connectDB();
    console.log(`Server running on port ${PORT}`);
});