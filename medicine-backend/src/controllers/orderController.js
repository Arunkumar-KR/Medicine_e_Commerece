const pool = require("../db/db");



// CREATE ORDER
const createOrder = async (req,res) => {

const client = await pool.connect();

try {

await client.query("BEGIN");



// USER
const userId = req.user.id;



// FRONTEND DATA
const {

delivery_address,
city,
pincode,
phone_number,
payment_method

} = req.body;



// GET CART
const cartResult = await client.query(

`SELECT id FROM carts WHERE user_id = $1`,

[userId]

);



// CART NOT FOUND
if (cartResult.rows.length === 0) {

return res.status(404).json({

message:"Cart not found"

});

}



const cartId = cartResult.rows[0].id;



// GET CART ITEMS
const cartItemsResult = await client.query(

`

SELECT

cart_items.id,
cart_items.quantity,

inventory.id AS inventory_id,
inventory.price,
inventory.stock_quantity

FROM cart_items

JOIN inventory
ON cart_items.inventory_id = inventory.id

WHERE cart_items.cart_id = $1

`,

[cartId]

);



const cartItems = cartItemsResult.rows;



// EMPTY CART
if (cartItems.length === 0) {

return res.status(400).json({

message:"Cart is empty"

});

}



// TOTAL
let totalAmount = 0;

for (const item of cartItems) {

totalAmount +=

Number(item.price) *

Number(item.quantity);

}



// CREATE ORDER
const orderResult = await client.query(

`

INSERT INTO orders

(

user_id,
total_amount,
delivery_address,
city,
pincode,
phone_number

)

VALUES($1,$2,$3,$4,$5,$6)

RETURNING id

`,

[
userId,
totalAmount,
delivery_address,
city,
pincode,
phone_number
]

);



const orderId = orderResult.rows[0].id;



// INSERT ORDER ITEMS
for (const item of cartItems) {



// STOCK CHECK
if (item.quantity > item.stock_quantity) {

throw new Error("Insufficient stock");

}



const subtotal =

Number(item.price) *

Number(item.quantity);



// INSERT ORDER ITEM
await client.query(

`

INSERT INTO order_items

(

order_id,
inventory_id,
quantity,
price,
subtotal

)

VALUES($1,$2,$3,$4,$5)

`,

[
orderId,
item.inventory_id,
item.quantity,
item.price,
subtotal
]

);



// REDUCE STOCK
await client.query(

`

UPDATE inventory

SET stock_quantity = stock_quantity - $1

WHERE id = $2

`,

[
item.quantity,
item.inventory_id
]

);

}



// CREATE PAYMENT
await client.query(

`

INSERT INTO payments

(

order_id,
payment_method,
payment_status,
paid_amount

)

VALUES($1,$2,$3,$4)

`,

[
orderId,
payment_method,
"pending",
totalAmount
]

);



// CLEAR CART
await client.query(

`DELETE FROM cart_items WHERE cart_id = $1`,

[cartId]

);



await client.query("COMMIT");



res.status(201).json({

message:"Order placed successfully",

order_id:orderId

});

}

catch (error) {

await client.query("ROLLBACK");

console.log(error);

res.status(500).json({

message:"Failed to place order"

});

}

finally {

client.release();

}

};



// GET MY ORDERS
const getMyOrders = async (req,res) => {

try {

const userId = req.user.id;



const result = await pool.query(

`

SELECT

orders.id,
orders.total_amount,
orders.delivery_address,
orders.city,
orders.phone_number,
orders.order_status,
orders.created_at,

payments.payment_status

FROM orders

LEFT JOIN payments
ON orders.id = payments.order_id

WHERE orders.user_id = $1

ORDER BY orders.created_at DESC

`,

[userId]

);



res.json(result.rows);

}

catch (error) {

console.log(error);

res.status(500).json({

message:"Failed to fetch orders"

});

}

};

const getOrderDetails = async (req,res) => {

try {

const { id } = req.params;



const result = await pool.query(

`

SELECT

orders.id AS order_id,
orders.total_amount,
orders.order_status,
orders.created_at,

payments.payment_status,

medicines.medicine_name,

order_items.quantity,
order_items.price,
order_items.subtotal

FROM orders

JOIN order_items
ON orders.id = order_items.order_id

JOIN inventory
ON order_items.inventory_id = inventory.id

JOIN medicines
ON inventory.medicine_id = medicines.id

LEFT JOIN payments
ON orders.id = payments.order_id

WHERE orders.id = $1

`,

[id]

);



res.json(result.rows);

}

catch (error) {

console.log(error);

res.status(500).json({

message:"Failed to fetch order details"

});

}

};
const PDFDocument =
  require("pdfkit");

const downloadInvoice =
  async (req, res) => {
    try {
      const { id } =
        req.params;

      const result =
        await pool.query(
          `
          SELECT

          orders.id AS order_id,
          orders.total_amount,
          orders.created_at,
          orders.delivery_address,
          orders.city,
          orders.phone_number,

          payments.payment_status,

          medicines.medicine_name,

          order_items.quantity,
          order_items.price,
          order_items.subtotal

          FROM orders

          JOIN order_items
          ON orders.id = order_items.order_id

          JOIN inventory
          ON order_items.inventory_id = inventory.id

          JOIN medicines
          ON inventory.medicine_id = medicines.id

          LEFT JOIN payments
          ON orders.id = payments.order_id

          WHERE orders.id = $1
          `,
          [id]
        );

      const items =
        result.rows;

      if (
        items.length === 0
      ) {
        return res
          .status(404)
          .json({
            message:
              "Invoice not found"
          });
      }

      const order =
        items[0];

      /* =========================
         PDF
      ========================= */

      const doc =
        new PDFDocument({
          margin: 40,
          size: "A4"
        });

      res.setHeader(
        "Content-Type",
        "application/pdf"
      );

      res.setHeader(
        "Content-Disposition",
        `attachment; filename=invoice-${id}.pdf`
      );

      doc.pipe(res);

      /* =========================
         PAGE BACKGROUND
      ========================= */

      doc
        .roundedRect(
          18,
          18,
          559,
          805,
          16
        )
        .lineWidth(1)
        .stroke("#dbe4dc");

      /* =========================
         HEADER
      ========================= */

      doc
        .roundedRect(
          20,
          20,
          555,
          105,
          14
        )
        .fill("#0f172a");

      /* LOGO */

      doc
        .circle(
          58,
          72,
          24
        )
        .fill("#22c55e");

      doc
        .fillColor(
          "white"
        )
        .fontSize(18)
        .font(
          "Helvetica-Bold"
        )
        .text(
          "MC",
          46,
          64
        );

      /* BRAND */

/* MEDI */

doc
  .fillColor("white")
  .fontSize(30)
  .font("Helvetica-Bold")
  .text(
    "Medi",
    92,
    48,
    {
      continued: true
    }
  );

/* CARE+ */

doc
  .fillColor("#4ade80")
  .text(
    "Care+",
    {
      continued: false
    }
  );

   doc
  .fillColor("#cbd5e1")
  .fontSize(11)
  .font("Helvetica")
  .text(
    "Trusted Digital Healthcare Platform",
    94,
    82
  );
      /* INVOICE */

      doc
        .fillColor(
          "white"
        )
        .fontSize(24)
        .font(
          "Helvetica-Bold"
        )
        .text(
          "INVOICE",
          410,
          48
        );

      doc
        .fontSize(11)
        .font(
          "Helvetica"
        )
        .fillColor(
          "#cbd5e1"
        )
        .text(
          `Invoice ID : #${order.order_id}`,
          410,
          82
        );

      /* =========================
         CUSTOMER SECTION
      ========================= */

      doc
        .roundedRect(
          40,
          150,
          240,
          135,
          12
        )
        .fillAndStroke(
          "#f8fafc",
          "#e2e8f0"
        );

      doc
        .fillColor(
          "#0f172a"
        )
        .fontSize(15)
        .font(
          "Helvetica-Bold"
        )
        .text(
          "Customer Details",
          58,
          168
        );

      /* DIVIDER */

      doc
        .moveTo(
          58,
          192
        )
        .lineTo(
          255,
          192
        )
        .strokeColor(
          "#d1d5db"
        )
        .stroke();

      /* DETAILS */

      doc
        .fillColor(
          "#374151"
        )
        .fontSize(11)
        .font(
          "Helvetica"
        )
        .text(
          `Phone : ${order.phone_number}`,
          58,
          208
        )

        .text(
          `City : ${order.city}`,
          58,
          230
        )

        .text(
          `Address : ${order.delivery_address}`,
          58,
          252,
          {
            width: 190
          }
        );

      /* =========================
         ORDER SUMMARY
      ========================= */

      doc
        .roundedRect(
          300,
          150,
          235,
          135,
          12
        )
        .fillAndStroke(
          "#f8fafc",
          "#e2e8f0"
        );

      doc
        .fillColor(
          "#0f172a"
        )
        .fontSize(15)
        .font(
          "Helvetica-Bold"
        )
        .text(
          "Order Summary",
          320,
          168
        );

      /* DIVIDER */

      doc
        .moveTo(
          320,
          192
        )
        .lineTo(
          510,
          192
        )
        .strokeColor(
          "#d1d5db"
        )
        .stroke();

      /* SUMMARY DETAILS */

      doc
        .fillColor(
          "#374151"
        )
        .fontSize(11)
        .font(
          "Helvetica"
        )
.text(
  `Order Date : ${new Date(
    order.created_at
  ).toLocaleDateString()}  ${new Date(
    order.created_at
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  })}`,
  320,
  208
)

        .text(
          `Payment : ${order.payment_status}`,
          320,
          230
        )

        .text(
          `Total : ₹${order.total_amount}`,
          320,
          252
        );

      /* =========================
         TABLE HEADER
      ========================= */

      doc
        .roundedRect(
          40,
          320,
          495,
          38,
          8
        )
        .fill("#0f172a");

      doc
        .fillColor(
          "white"
        )
        .font(
          "Helvetica-Bold"
        )
        .fontSize(11)

        .text(
          "Medicine",
          58,
          334
        )

        .text(
          "Qty",
          300,
          334
        )

        .text(
          "Price",
          368,
          334
        )

        .text(
          "Subtotal",
          450,
          334
        );

      /* =========================
         TABLE ROWS
      ========================= */

      let y = 372;

      items.forEach(
        (
          item,
          index
        ) => {
          /* ROW BG */

          doc
            .roundedRect(
              40,
              y - 10,
              495,
              36,
              6
            )
            .fillAndStroke(
              index % 2 ===
                0
                ? "#f8fafc"
                : "#ffffff",
              "#e5e7eb"
            );

          /* CONTENT */

          doc
            .fillColor(
              "#111827"
            )
            .font(
              "Helvetica"
            )
            .fontSize(10)

            .text(
              item.medicine_name,
              58,
              y,
              {
                width: 210,
                ellipsis:
                  true
              }
            )

            .text(
              item.quantity,
              305,
              y
            )

            .text(
              `₹${item.price}`,
              362,
              y
            )

            .text(
              `₹${item.subtotal}`,
              448,
              y
            );

          y += 44;
        }
      );

      /* =========================
         TOTAL CARD
      ========================= */

      doc
        .roundedRect(
          330,
          y + 22,
          205,
          82,
          12
        )
        .fill("#22c55e");

      doc
        .fillColor(
          "white"
        )
        .font(
          "Helvetica-Bold"
        )
        .fontSize(15)

        .text(
          "Total Amount",
          380,
          y + 44
        );

      doc
        .fontSize(26)
        .text(
          `₹${order.total_amount}`,
          372,
          y + 66
        );

      /* =========================
         THANK YOU
      ========================= */

      doc
        .roundedRect(
          40,
          y + 25,
          250,
          80,
          12
        )
        .fillAndStroke(
          "#f0fdf4",
          "#bbf7d0"
        );

      doc
        .fillColor(
          "#166534"
        )
        .font(
          "Helvetica-Bold"
        )
        .fontSize(14)
        .text(
          "Thank You!",
          60,
          y + 48
        );

      doc
        .fillColor(
          "#374151"
        )
        .font(
          "Helvetica"
        )
        .fontSize(10)
        .text(
          "Thank you for choosing MediCare+ for your healthcare needs.",
          60,
          y + 70,
          {
            width: 190
          }
        );

      /* =========================
         FOOTER
      ========================= */

      doc
        .fillColor(
          "#6b7280"
        )
        .fontSize(10)
        .font(
          "Helvetica"
        )

        .text(
          "MediCare+ • Trusted Digital Pharmacy Partner",
          40,
          770,
          {
            align:
              "center"
          }
        )

        .text(
          "Safe Medicines • Secure Payments • Fast Delivery",
          40,
          788,
          {
            align:
              "center"
          }
        );

      /* END */

      doc.end();
    } catch (error) {
      console.log(error);

      res.status(500).json({
        message:
          "Failed to generate invoice"
      });
    }
  };

module.exports = {
  downloadInvoice
};
// ----------------------------------------------------------
const getAllOrders = async (req,res) => {

try {

const result = await pool.query(

`

SELECT

orders.id,
orders.total_amount,
orders.order_status,
orders.created_at,

users.full_name,
users.email,

payments.payment_status

FROM orders

JOIN users
ON orders.user_id = users.id

LEFT JOIN payments
ON orders.id = payments.order_id

ORDER BY orders.created_at DESC

`

);



res.json(result.rows);

}

catch (error) {

console.log(error);



res.status(500).json({

message:"Failed to fetch orders"

});

}

};


const updateOrderStatus = async (req,res) => {

try {

const { id } = req.params;

const { order_status } = req.body;



await pool.query(

`

UPDATE orders

SET order_status = $1

WHERE id = $2

`,

[order_status,id]

);



res.json({

message:"Order status updated"

});

}

catch (error) {

console.log(error);



res.status(500).json({

message:"Failed to update order"

});

}

};

// EXPORTS
module.exports = {

createOrder,
getMyOrders,
getOrderDetails,
downloadInvoice,
getAllOrders,
updateOrderStatus

};