const mongoose = require("mongoose");

async function connectdb(){
    try{
        mongoose.connect(process.env.MONGOO_URI);
        console.log('db connected sucesfully');

    }catch(error){
        console.log("DB connection error",error);
    }
}
module.exports = connectdb; 