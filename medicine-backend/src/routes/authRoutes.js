const express = require("express");

const router = express.Router();



// CONTROLLERS

const {

    registerUser,

    loginUser,

    getUsers,

    makeAdmin,

    removeAdmin

} = require("../controllers/authController");



// MIDDLEWARES

const verifyToken =

require("../middleware/authMiddleware");



const adminMiddleware =

require("../middleware/adminMiddleware");





// REGISTER

router.post(

    "/register",

    registerUser

);



// LOGIN

router.post(

    "/login",

    loginUser

);



// GET ALL USERS

router.get(

    "/users",

    verifyToken,

    adminMiddleware,

    getUsers

);



// MAKE ADMIN

router.put(

    "/make-admin/:id",

    verifyToken,

    adminMiddleware,

    makeAdmin

);



// REMOVE ADMIN

router.put(

    "/remove-admin/:id",

    verifyToken,

    adminMiddleware,

    removeAdmin

);





module.exports = router;