const pool =
  require("../db/db");

/* =========================
   ADD TO CART
========================= */

const addToCart =
  async (req, res) => {

    try {

      const userId =
        req.user.id;

      const {
        inventory_id,
        quantity
      } = req.body;

      /* VALIDATION */

      if (
        !inventory_id ||
        !quantity
      ) {

        return res
          .status(400)
          .json({

            message:
              "Inventory and quantity required"

          });

      }

      if (quantity <= 0) {

        return res
          .status(400)
          .json({

            message:
              "Invalid quantity"

          });

      }

      /* =========================
         GET USER CART
      ========================= */

      const cartResult =
        await pool.query(

          `
          SELECT id
          FROM carts
          WHERE user_id = $1
          `,

          [userId]

        );

      let cartId;

      /* CREATE CART */

      if (
        cartResult.rows
          .length === 0
      ) {

        const newCart =
          await pool.query(

            `
            INSERT INTO carts(user_id)

            VALUES($1)

            RETURNING id
            `,

            [userId]

          );

        cartId =
          newCart.rows[0]
            .id;

      }

      else {

        cartId =
          cartResult.rows[0]
            .id;

      }

      /* =========================
         CHECK STOCK
      ========================= */

      const stockResult =
        await pool.query(

          `
          SELECT
          stock_quantity,
          is_active

          FROM inventory

          WHERE id = $1
          `,

          [inventory_id]

        );

      /* INVENTORY NOT FOUND */

      if (
        stockResult.rows
          .length === 0
      ) {

        return res
          .status(404)
          .json({

            message:
              "Medicine not found"

          });

      }

      const stock =
        stockResult.rows[0]
          .stock_quantity;

      const isActive =
        stockResult.rows[0]
          .is_active;

      /* CHECK ACTIVE */

      if (!isActive) {

        return res
          .status(400)
          .json({

            message:
              "Medicine unavailable"

          });

      }

      /* =========================
         CHECK EXISTING ITEM
      ========================= */

      const existingItem =
        await pool.query(

          `
          SELECT
          id,
          quantity

          FROM cart_items

          WHERE cart_id = $1
          AND inventory_id = $2
          `,

          [
            cartId,
            inventory_id
          ]

        );

      /* =========================
         ITEM EXISTS
      ========================= */

      if (
        existingItem.rows
          .length > 0
      ) {

        const newQuantity =

          existingItem
            .rows[0]
            .quantity +

          quantity;

        /* STOCK VALIDATION */

        if (
          newQuantity >
          stock
        ) {

          return res
            .status(400)
            .json({

              message:
                `Only ${stock} items available`

            });

        }

        /* UPDATE */

        await pool.query(

          `
          UPDATE cart_items

          SET quantity = $1

          WHERE id = $2
          `,

          [

            newQuantity,

            existingItem
              .rows[0]
              .id

          ]

        );

      }

      /* =========================
         NEW ITEM
      ========================= */

      else {

        /* STOCK VALIDATION */

        if (
          quantity > stock
        ) {

          return res
            .status(400)
            .json({

              message:
                `Only ${stock} items available`

            });

        }

        /* INSERT */

        await pool.query(

          `
          INSERT INTO cart_items(

          cart_id,
          inventory_id,
          quantity

          )

          VALUES($1,$2,$3)
          `,

          [

            cartId,
            inventory_id,
            quantity

          ]

        );

      }

      /* REALTIME */

      const io =
        req.app.get("io");

      io.emit(
        "cartUpdated"
      );

      res.status(201).json({

        message:
          "Medicine added to cart"

      });

    }

    catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          "Failed to add to cart"

      });

    }

};

/* =========================
   GET CART ITEMS
========================= */

const getCartItems =
  async (req, res) => {

    try {

      const user_id =
        req.user.id;

      const result =
        await pool.query(

          `
          SELECT

          cart_items.id,

          medicines.medicine_name,

          inventory.price,

          inventory.stock_quantity,

          cart_items.quantity,

          inventory.id AS inventory_id

          FROM cart_items

          JOIN carts
          ON cart_items.cart_id = carts.id

          JOIN inventory
          ON cart_items.inventory_id = inventory.id

          JOIN medicines
          ON inventory.medicine_id = medicines.id

          WHERE carts.user_id = $1

          AND inventory.is_active = TRUE
          `,

          [user_id]

        );

      res.json(
        result.rows
      );

    }

    catch (error) {

      console.error(
        error
      );

      res.status(500).json({

        message:
          "Failed to fetch cart"

      });

    }

};

/* =========================
   UPDATE CART QUANTITY
========================= */

const updateCartQuantity =
  async (req, res) => {

    try {

      const cartItemId =
        req.params.id;

      const {
        quantity
      } = req.body;

      /* VALIDATION */

      if (
        quantity <= 0
      ) {

        return res
          .status(400)
          .json({

            message:
              "Invalid quantity"

          });

      }

      /* GET STOCK */

      const stockResult =
        await pool.query(

          `
          SELECT

          inventory.stock_quantity

          FROM cart_items

          JOIN inventory
          ON cart_items.inventory_id = inventory.id

          WHERE cart_items.id = $1
          `,

          [cartItemId]

        );

      if (
        stockResult.rows
          .length === 0
      ) {

        return res
          .status(404)
          .json({

            message:
              "Cart item not found"

          });

      }

      const stock =
        stockResult.rows[0]
          .stock_quantity;

      /* STOCK CHECK */

      if (
        quantity > stock
      ) {

        return res
          .status(400)
          .json({

            message:
              `Only ${stock} items available`

          });

      }

      /* UPDATE */

      await pool.query(

        `
        UPDATE cart_items

        SET quantity = $1

        WHERE id = $2
        `,

        [
          quantity,
          cartItemId
        ]

      );

      /* REALTIME */

      const io =
        req.app.get("io");

      io.emit(
        "cartUpdated"
      );

      res.json({

        message:
          "Cart quantity updated"

      });

    }

    catch (error) {

      console.error(
        error
      );

      res.status(500).json({

        message:
          "Failed to update quantity"

      });

    }

};

/* =========================
   REMOVE CART ITEM
========================= */

const removeCartItem =
  async (req, res) => {

    try {

      const cartItemId =
        req.params.id;

      await pool.query(

        `
        DELETE FROM cart_items

        WHERE id = $1
        `,

        [cartItemId]

      );

      /* REALTIME */

      const io =
        req.app.get("io");

      io.emit(
        "cartUpdated"
      );

      res.json({

        message:
          "Cart item removed"

      });

    }

    catch (error) {

      console.error(
        error
      );

      res.status(500).json({

        message:
          "Failed to remove item"

      });

    }

};

module.exports = {

  addToCart,

  getCartItems,

  updateCartQuantity,

  removeCartItem

};