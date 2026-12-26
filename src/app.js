const express = require('express');

const home_router = require("./routes/home.route")
const register_route = require("./routes/register.route");

const app = express();
app.use(express.json());

app.use('/api',home_router);

app.use('/api',register_route);

module.exports = app;