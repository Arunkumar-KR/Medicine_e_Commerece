CREATE TABLE orders (

    id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL,

    total_amount NUMERIC(10,2) NOT NULL,

    order_status VARCHAR(30) DEFAULT 'pending',

    delivery_address TEXT NOT NULL,

    city VARCHAR(100),

    pincode VARCHAR(20),

    phone_number VARCHAR(20),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_order_user
        FOREIGN KEY(user_id)
        REFERENCES users(id)

);



SELECT*FROM orders;