const express = require('express');
const home_router = require("../src/routes/home.route")
const app = express();
app.use(express.json());

app.use('/api',home_router);

module.exports = app;