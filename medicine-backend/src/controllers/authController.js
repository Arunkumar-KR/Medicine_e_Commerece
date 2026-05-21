const pool = require("../db/db");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");





// LOGIN USER

const loginUser = async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;





        // CHECK USER EXISTS

        const UserResult = await pool.query(

            `
            SELECT *
            FROM users
            WHERE email = $1
            `,

            [email]

        );





        // USER NOT FOUND

        if (

            UserResult.rows.length === 0

        ) {

            return res.status(404).json({

                message: "User Not Found"

            });

        }





        // GET USER

        const user =

        UserResult.rows[0];





        // CHECK PASSWORD

        const isPasswordValid =

        await bcrypt.compare(

            password,

            user.password_hash

        );





        if (!isPasswordValid) {

            return res.status(401).json({

                message: "Invalid Password"

            });

        }





        // GENERATE JWT TOKEN

        const token = jwt.sign(

            {

                id: user.id,

                email: user.email,

                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }

        );





        // RESPONSE

        res.json({

            message: "Login successful",



            token,



            user: {

                id: user.id,

                full_name: user.full_name,

                email: user.email,

                role: user.role

            }

        });

    }

    catch (error) {

        console.error(error);



        res.status(500).json({

            message: "Failed to login"

        });

    }

};





// GET ALL USERS

const getUsers = async (req, res) => {

    try {

        const result = await pool.query(

            `
            SELECT
            id,
            full_name,
            email,
            role

            FROM users

            ORDER BY id ASC
            `
        );



        res.json(

            result.rows

        );

    }

    catch (error) {

        console.log(error);



        res.status(500).json({

            message: "Failed To Fetch Users"

        });

    }

};





// MAKE ADMIN

const makeAdmin = async (req, res) => {

    try {

        const { id } = req.params;





        await pool.query(

            `
            UPDATE users

            SET role = 'admin'

            WHERE id = $1
            `,

            [id]

        );





        res.json({

            message:

            "User promoted to admin"

        });

    }

    catch (error) {

        console.log(error);



        res.status(500).json({

            message:

            "Failed to make admin"

        });

    }

};





// REMOVE ADMIN

const removeAdmin = async (req, res) => {

    try {

        const { id } = req.params;





        await pool.query(

            `
            UPDATE users

            SET role = 'user'

            WHERE id = $1
            `,

            [id]

        );





        res.json({

            message:

            "Admin removed successfully"

        });

    }

    catch (error) {

        console.log(error);



        res.status(500).json({

            message:

            "Failed to remove admin"

        });

    }

};





// REGISTER USER

const registerUser = async (req, res) => {

    try {

        const {

            full_name,

            email,

            password

        } = req.body;





        // HASH PASSWORD

        const hashedPassword =

        await bcrypt.hash(

            password,

            10

        );





        // INSERT USER

        const result = await pool.query(

            `
            INSERT INTO users

            (
                full_name,
                email,
                password_hash
            )

            VALUES ($1, $2, $3)

            RETURNING
            id,
            full_name,
            email,
            role
            `,

            [

                full_name,

                email,

                hashedPassword

            ]

        );





        res.status(201).json({

            message:

            "User registered successfully",



            user:

            result.rows[0]

        });

    }

    catch (error) {

        console.error(error);



        res.status(500).json({

            message:

            "Failed to register"

        });

    }

};





module.exports = {

    registerUser,

    loginUser,

    getUsers,

    makeAdmin,

    removeAdmin

};