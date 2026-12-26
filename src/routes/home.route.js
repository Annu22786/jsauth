const express = require ('express');
const router = express.Router();
const get_home = require('../controllers/home.logic')

router.get('/home', get_home);

module.exports = router;