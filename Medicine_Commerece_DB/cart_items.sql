

CREATE TABLE cart_items (
 
    id SERIAL PRIMARY KEY,
 
    cart_id INTEGER NOT NULL,
 
    inventory_id INTEGER NOT NULL,
 
    quantity INTEGER NOT NULL,
 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_cart
        FOREIGN KEY(cart_id)
        REFERENCES carts(id),
 
    CONSTRAINT fk_inventory
        FOREIGN KEY(inventory_id)
        REFERENCES inventory(id)
 
);



INSERT INTO cart_items
(
    cart_id,
    inventory_id,
    quantity
)
VALUES
(
    14,
    6,
    2
);
 
INSERT INTO cart_items
(
    cart_id,
    inventory_id,
    quantity
)
VALUES
(
    7,
    2,
    1
);
 
INSERT INTO cart_items
(
    cart_id,
    inventory_id,
    quantity
)
VALUES
(
    10,
    3,
    3
);
 
INSERT INTO cart_items
(
    cart_id,
    inventory_id,
    quantity
)
VALUES
(
    7,
    4,
    1
);
 
INSERT INTO cart_items
(
    cart_id,
    inventory_id,
    quantity
)
VALUES
(
    5,
    1,
    2
);
SELECT *from cart_items;
