const pool = require("../db/db");


// GET ALL MEDICINES

const getMedicines = async (req, res) => {

    try {

        const result = await pool.query(

            `
SELECT

inventory.id AS inventory_id,

medicines.id AS medicine_id,

medicines.medicine_name,

medicines.description,

medicines.category,

medicines.manufacturer,

medicines.requires_prescription,

inventory.stock_quantity,

inventory.price,

inventory.expiry_date,

CASE

WHEN inventory.stock_quantity < 10

THEN true

ELSE false

END AS low_stock

FROM medicines

JOIN inventory

ON medicines.id = inventory.medicine_id

WHERE inventory.is_active = TRUE
            `

        );

        res.json(result.rows);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            error: "Failed to fetch medicines"

        });

    }

};

// ADD MEDICINE

const addMedicine = async (req, res) => {

    const client = await pool.connect();

    try {

        const {

medicine_name,

description,

category,

manufacturer,

stock_quantity,

price,

expiry_date,

requires_prescription

        } = req.body;





        // VALIDATION

        if (

            !medicine_name ||

            !description ||

            !category ||

            !manufacturer||
                !stock_quantity ||
                !price ||
                !expiry_date



        ) {

            return res.status(400).json({

                message: "All fields are required"

            });

        }





        await client.query("BEGIN");





        // INSERT MEDICINE

const medicineResult = await pool.query(

    `

    INSERT INTO medicines

    (

        medicine_name,

        description,

        category,

        manufacturer,

        requires_prescription

    )

    VALUES ($1,$2,$3,$4,$5)

    RETURNING id

    `,

    [

        medicine_name,

        description,

        category,

        manufacturer,

        requires_prescription

    ]

);




        const medicineId =

            medicineResult.rows[0].id;





        // INSERT INVENTORY
await pool.query(

    `

    INSERT INTO inventory

    (

        pharmacy_id,

        medicine_id,

        stock_quantity,

        price,

        expiry_date

    )

    VALUES ($1,$2,$3,$4,$5)

    `,

    [

        8,

        medicineId,

        stock_quantity,

        price,

        expiry_date

    ]

);





        await client.query("COMMIT");





        res.json({

            message: "Medicine Added Successfully"

        });

    }

    catch (error) {

        await client.query("ROLLBACK");



        console.log(

            "ADD MEDICINE ERROR:",

            error

        );





        res.status(500).json({

            message: error.message

        });

    }

    finally {

        client.release();

    }

};





// UPDATE MEDICINE

const updateMedicine = async (req, res) => {

    try {

        const { id } = req.params;



        const {

medicine_name,
description,
category,
manufacturer,
requires_prescription,
stock_quantity,
price,
expiry_date

} = req.body;





        await pool.query(

            `
            UPDATE medicines

            SET
            medicine_name = $1,
            description = $2,
            category = $3,
            manufacturer = $4

            WHERE id = $5
            `,

            [

                medicine_name,

                description,

                category,

                manufacturer,

                id

            ]

        );
      

        await pool.query(

    `

    UPDATE inventory

    SET

    stock_quantity = $1,

    price = $2,

    expiry_date = $3

    WHERE medicine_id = $4

    `,

    [

        stock_quantity,

        price,

        expiry_date,

        id

    ]

);




        res.json({

            message: "Medicine Updated Successfully"

        });

    }

    catch (error) {

        console.log(error);



        res.status(500).json({

            message: "Failed To Update Medicine"

        });

    }

};





// DELETE MEDICINE

const deleteMedicine =
  async (req, res) => {

    try {

      const { id } =
        req.params;

      /* SOFT DELETE */

      await pool.query(

        `
        UPDATE inventory
        SET is_active = FALSE
        WHERE id = $1
        `,

        [id]

      );

      res.status(200).json({

        message:
          "Medicine Removed From Inventory"

      });

    }

    catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          "Failed To Remove Medicine"

      });

    }

};




module.exports = {

    getMedicines,

    addMedicine,

    updateMedicine,

    deleteMedicine


};