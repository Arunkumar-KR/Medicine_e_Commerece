const express = require("express");

const router = express.Router();

// imported all required controller functions

const { addToCart,getCartItems,removeCartItem,updateCartQuantity} = require("../controllers/cartController");
// JWT middleware
const verifyToken =
require("../middleware/authMiddleware");
// add item to cart
router.post("/add",verifyToken,addToCart);
// get all cart items
router.get( "/",verifyToken,getCartItems);
// UPDATED 
// remove cart item using cart item id

router.delete("/item/:id",verifyToken,removeCartItem);
// update cart quantity using cart item id
router.put("/item/:id", verifyToken, updateCartQuantity);




module.exports = router;