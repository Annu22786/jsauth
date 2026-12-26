const usermodel = require("../module/auth.module");

async function register(req,res){
  const post = await usermodel.create({
    email : req.body.email,
    password : req.body.password,
    confirm_password : req.body.confirm_password
  })
  res.status(201).json({
    "message":"Registerd"
  });
};


module.exports = { register } ;