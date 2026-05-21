CREATE TABLE order_items (

    id SERIAL PRIMARY KEY,

    order_id INTEGER NOT NULL,

    inventory_id INTEGER NOT NULL,

    quantity INTEGER NOT NULL,

    price NUMERIC(10,2) NOT NULL,

    subtotal NUMERIC(10,2) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_order
        FOREIGN KEY(order_id)
        REFERENCES orders(id),

    CONSTRAINT fk_order_inventory
        FOREIGN KEY(inventory_id)
        REFERENCES inventory(id)

);



SELECT*FROM order_items;