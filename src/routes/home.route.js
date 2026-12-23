const express = require ('express');
const router = express.Route();
const get_home = require('./src/controllers/home.logic')

router.get('/'(req,res), get_home);

module.exports = router;