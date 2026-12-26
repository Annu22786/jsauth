require('dotenv').config();
const app = require('./src/app');
const port = 3000;


const db = require('./src/db/db');

db()
app.listen(port,() =>  {
    console.log("server running on port",port);
})