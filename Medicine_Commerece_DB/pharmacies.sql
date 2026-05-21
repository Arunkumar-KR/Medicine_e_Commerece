

CREATE TABLE pharmacies (
 
    id SERIAL PRIMARY KEY,
 
    owner_id INTEGER NOT NULL,
 
    pharmacy_name VARCHAR(150) NOT NULL,
 
    address TEXT NOT NULL,
 
    city VARCHAR(100),
 
    is_verified BOOLEAN DEFAULT FALSE,
 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_owner
        FOREIGN KEY(owner_id)
        REFERENCES users(id)
 
);


INSERT INTO pharmacies
(owner_id, pharmacy_name, address, city)
VALUES
(
    8,
    'Apollo Pharmacy',
    'Anna Nagar Main Road',
    'Madurai'
);

INSERT INTO pharmacies
(owner_id, pharmacy_name, address, city)
VALUES
(
    9,
    'NetMed Pharmacy',
    'Gandhi Main Road',
    'Madurai'
);
INSERT INTO pharmacies
(owner_id, pharmacy_name, address, city)
VALUES
(
    10,
    ' Nilla Pharmacy',
    'K K Nagar Main Road',
    'Madurai'
);

INSERT INTO pharmacies
(owner_id, pharmacy_name, address, city)
VALUES
(
    11,
    'Medicare Pharmacy',
    'Goripalayam Main Road',
    'Madurai'
);INSERT INTO pharmacies
(owner_id, pharmacy_name, address, city)
VALUES
(
    12,
    'Clinical Pharmacy',
    'Nehru Road',
    'Madurai'
);INSERT INTO pharmacies
(owner_id, pharmacy_name, address, city)
VALUES
(
    13,
    'Aravind Pharmacy',
    '14th East Street',
    'Madurai'
);
SELECT *FROM pharmacies;

DELETE FROM pharmacies WHERE owner_id IN(1,2,3,4);
