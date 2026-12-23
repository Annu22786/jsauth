const { get } = require("mongoose")

const get_home = (req,res) => {
    res.send('hello world');
}

module.exports = get_home;