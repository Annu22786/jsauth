const registercenter = require("../controllers/register.controller");
const {query} = require('express-validator');

const express = require("express");
const router = express.Router();

router.post("/register",query('req.body.email').Required(),registercenter.register)

module.exports = router;