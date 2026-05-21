CREATE TABLE payments (

    id SERIAL PRIMARY KEY,

    order_id INTEGER NOT NULL,

    payment_method VARCHAR(50) NOT NULL,

    payment_status VARCHAR(30) DEFAULT 'pending',

    transaction_id VARCHAR(255),

    paid_amount NUMERIC(10,2) NOT NULL,

    paid_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_payment_order
        FOREIGN KEY(order_id)
        REFERENCES orders(id)

);


SELECT*FROM payments;