const express = require("express");
const pool = require("../db/db");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {

    createRazorpayOrder,

    verifyPayment

} = require("../controllers/paymentController");



router.post(

    "/create-order",

    verifyToken,

    createRazorpayOrder

);
router.post(

    "/verify-payment",

    verifyToken,

    verifyPayment

);



module.exports = router;