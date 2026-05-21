const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const verifyAdmin = require("../middleware/adminMiddleware");

const {

getDashboardStats

} = require("../controllers/adminController");



router.get(

"/dashboard",

verifyToken,

verifyAdmin,

getDashboardStats

);



module.exports = router;