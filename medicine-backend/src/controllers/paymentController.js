const Razorpay = require("razorpay");
const crypto = require("crypto");

const pool = require("../db/db");

const razorpay = new Razorpay({

    key_id: process.env.RAZORPAY_KEY_ID,

    key_secret: process.env.RAZORPAY_KEY_SECRET

});



const createRazorpayOrder = async (req, res) => {

    try {

        const { amount } = req.body;



        const options = {

            amount: amount * 100,

            currency: "INR",

            receipt: `receipt_${Date.now()}`

        };



        const order = await razorpay.orders.create(options);



        res.json(order);

    }

    catch (error) {

        console.log(error);



        res.status(500).json({

            message: "Failed to create Razorpay order"

        });

    }

};
const verifyPayment = async (req, res) => {

    try {

        const {

            razorpay_order_id,

            razorpay_payment_id,

            razorpay_signature

        } = req.body;



        // CREATE SIGNATURE
        const body =

            razorpay_order_id +

            "|" +

            razorpay_payment_id;



        // GENERATE EXPECTED SIGNATURE
        const expectedSignature = crypto

            .createHmac(

                "sha256",

                process.env.RAZORPAY_KEY_SECRET

            )

            .update(body.toString())

            .digest("hex");



        // VERIFY SIGNATURE
        const isAuthentic =

            expectedSignature === razorpay_signature;



        if (!isAuthentic) {

            return res.status(400).json({

                success: false,

                message: "Invalid payment signature"

            });

        }
        console.log("EXPECTED:", expectedSignature);

console.log("RECEIVED:", razorpay_signature);

console.log("MATCH:", isAuthentic);
        // UPDATE PAYMENT TABLE
await pool.query(

    `

    UPDATE payments

    SET

    payment_status = $1,

    transaction_id = $2,

    paid_at = CURRENT_TIMESTAMP

    WHERE order_id = (

        SELECT id

        FROM orders

        ORDER BY id DESC

        LIMIT 1

    )

    `,

    [

        "success",

        razorpay_payment_id

    ]

);



        res.json({

            success: true,

            message: "Payment verified successfully"

        });

    }

    catch (error) {

        console.log(error);



        res.status(500).json({

            success: false,

            message: "Payment verification failed"

        });

    }

};


module.exports = {

    createRazorpayOrder,
    verifyPayment

};