require("./config/db.js");

const express = require("express");
const app = express();

app.use(express.json());
app.use("/api/blogs", require("./routes/blogs.js"));

module.exports = app;
