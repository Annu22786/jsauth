const mongoose = require("mongoose");

const Userschema = new mongoose.Schema({
  "email" : "string",
  "password" : "string",
  "confirm_password" : "string",
});

const usermodel = mongoose.model("user",Userschema);

module.exports = usermodel;