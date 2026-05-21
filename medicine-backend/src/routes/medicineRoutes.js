const express = require("express");

const router = express.Router();

const {

    getMedicines,

    addMedicine,

    updateMedicine,

    deleteMedicine

} = require("../controllers/medicineController");

const verifyToken = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");



// GET ALL MEDICINES

router.get(

    "/",

    verifyToken,

    getMedicines

);



// ADD MEDICINE

router.post(

    "/add-medicine",

    verifyToken,

    adminMiddleware,

    addMedicine

);



// UPDATE MEDICINE

router.put(

    "/update-medicine/:id",

    verifyToken,

    adminMiddleware,

    updateMedicine

);



// DELETE MEDICINE

router.delete(

    "/delete-medicine/:id",

    verifyToken,

    adminMiddleware,

    deleteMedicine

);



module.exports = router;