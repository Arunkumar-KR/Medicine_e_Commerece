const express = require("express");

const router = express.Router();
const {createOrder,getMyOrders,getOrderDetails,downloadInvoice,getAllOrders,updateOrderStatus} = require("../controllers/orderController");

const verifyToken = require("../middleware/authMiddleware");
const verifyAdmin = require("../middleware/adminMiddleware");


router.get("/all-orders",verifyToken, verifyAdmin,getAllOrders);
router.get("/my-orders",verifyToken,getMyOrders);
router.get("/invoice/:id",verifyToken,downloadInvoice);
router.put("/update-status/:id",verifyToken,verifyAdmin,updateOrderStatus);
router.get("/:id",verifyToken,getOrderDetails);
router.post("/create", verifyToken, createOrder);




module.exports = router;