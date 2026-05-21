

CREATE TABLE inventory (
 
    id SERIAL PRIMARY KEY,
 
    pharmacy_id INTEGER NOT NULL,
 
    medicine_id INTEGER NOT NULL,
 
    stock_quantity INTEGER NOT NULL,
 
    price NUMERIC(10,2) NOT NULL,
 
    expiry_date DATE,
 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_pharmacy
        FOREIGN KEY(pharmacy_id)
        REFERENCES pharmacies(id),
 
    CONSTRAINT fk_medicine
        FOREIGN KEY(medicine_id)
        REFERENCES medicines(id)
 
);




CREATE TABLE inventory (
 
    id SERIAL PRIMARY KEY,
 
    pharmacy_id INTEGER NOT NULL,
 
    medicine_id INTEGER NOT NULL,
 
    stock_quantity INTEGER NOT NULL,
 
    price NUMERIC(10,2) NOT NULL,
 
    expiry_date DATE,
 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_pharmacy
        FOREIGN KEY(pharmacy_id)
        REFERENCES pharmacies(id),
 
    CONSTRAINT fk_medicine
        FOREIGN KEY(medicine_id)
        REFERENCES medicines(id)
 
);
 
 
INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    8,
    1,
    40,
    30.00,
    '2027-10-15'
);
 
INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    9,
    2,
    60,
    15.75,
    '2028-01-20'
);
 
INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    10,
    3,
    25,
    120.50,
    '2026-11-05'
);
 
INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    8,
    4,
    35,
    85.25,
    '2027-08-18'
);
 
INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    9,
    5,
    45,
    55.90,
    '2028-03-12'
);


-- -----------------------------------------------------------------



INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    10,
    6,
    45,
    55.90,
    '2027-03-12'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    11,
    7,
    65,
    55.90,
    '2029-09-12'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    12,
    8,
    58,
    55.90,
    '2028-05-12'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    13,
    9,
    59,
    55.90,
    '2027-08-14'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    8,
    10,
    65,
    55.90,
    '2028-03-12'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    9,
    11,
    70,
    55.90,
    '2029-02-25'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    10,
    12,
    80,
    55.90,
    '2028-03-12'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    11,
    13,
    85,
    55.90,
    '2029-03-22'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    12,
    14,
    45,
    55.90,
    '2026-12-12'
);INSERT INTO inventory
(
    pharmacy_id,
    medicine_id,
    stock_quantity,
    price,
    expiry_date
)
VALUES
(
    13,
    15,
    25,
    55.90,
    '2029-07-15'
);

 SELECT*FROM inventory;

 ALTER TABLE inventory
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;

 -- DELETE FROM inventory;