const express = require ('express');
const router = express.Router();
const op = require('../controllers/home.logic')

router.get('/home', op.get_home); 

module.exports = router;