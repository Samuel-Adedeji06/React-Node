const express = require("express");
const router = express.Router();
const { fetchAboutPage, displaySignUpPage, displayDashboard, } = require("../contollers/user.controller");



router.get('/about', fetchAboutPage) 

router.get('/signup', displaySignUpPage) 

router.get('/dashboard', displayDashboard)



module.exports = router