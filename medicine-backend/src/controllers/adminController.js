const pool = require("../db/db");



const getDashboardStats = async (req,res) => {

try {



// TOTAL REVENUE
const revenueResult = await pool.query(

`

SELECT

COALESCE(SUM(total_amount),0) AS total_revenue

FROM orders

WHERE order_status != 'cancelled'

`

);



// TOTAL ORDERS
const ordersResult = await pool.query(

`

SELECT COUNT(*) AS total_orders

FROM orders

`

);



// TOTAL MEDICINES
const medicinesResult = await pool.query(

`

SELECT COUNT(*) AS total_medicines

FROM medicines

`

);



// LOW STOCK
const lowStockResult = await pool.query(

`

SELECT COUNT(*) AS low_stock

FROM inventory

WHERE stock_quantity < 10

`

);



// RESPONSE
res.json({

totalRevenue:

revenueResult.rows[0].total_revenue,



totalOrders:

ordersResult.rows[0].total_orders,



totalMedicines:

medicinesResult.rows[0].total_medicines,



lowStock:

lowStockResult.rows[0].low_stock

});

}

catch (error) {

console.log(error);



res.status(500).json({

message:"Failed to load dashboard"

});

}

};



module.exports = {

getDashboardStats

};