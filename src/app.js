// src/app.js

const express = require("express");
const bodyParser = require("body-parser");
const router = require("./routes/regroutes.js");
require("./config/db.js");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use("/", router);

app.set("view engine", "ejs");
app.use(express.static("public"));


module.exports = app;
