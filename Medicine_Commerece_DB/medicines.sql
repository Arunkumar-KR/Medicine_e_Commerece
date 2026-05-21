

CREATE TABLE medicines (
 
    id SERIAL PRIMARY KEY,
 
    medicine_name VARCHAR(150) NOT NULL,
 
    description TEXT,
 
    category VARCHAR(100),
 
    manufacturer VARCHAR(150),
 
    requires_prescription BOOLEAN DEFAULT FALSE,
 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
 
);

INSERT INTO medicines
(
    medicine_name,
    description,
    category,
    manufacturer,
    requires_prescription
)
VALUES
(
    'Paracetamol',
    'Used for fever and body pain',
    'Fever',
    'Cipla',
    FALSE
);

INSERT INTO medicines
(
    medicine_name,
    description,
    category,
    manufacturer,
    requires_prescription
)
VALUES
(
    'Amoxicillin',
    'Antibiotic used for bacterial infections',
    'Antibiotic',
    'Sun Pharma',
    TRUE
);
 
INSERT INTO medicines
(
    medicine_name,
    description,
    category,
    manufacturer,
    requires_prescription
)
VALUES
(
    'Dolo 650',
    'Used for fever and mild pain relief',
    'Fever',
    'Micro Labs',
    FALSE
);
 
INSERT INTO medicines
(
    medicine_name,
    description,
    category,
    manufacturer,
    requires_prescription
)
VALUES
(
    'Cetirizine',
    'Used to treat allergy symptoms',
    'Allergy',
    'Cipla',
    FALSE
);
 
INSERT INTO medicines
(
    medicine_name,
    description,
    category,
    manufacturer,
    requires_prescription
)
VALUES
(
    'Azithromycin',
    'Antibiotic used for throat and chest infections',
    'Antibiotic',
    'Pfizer',
    TRUE
);
 
INSERT INTO medicines
(
    medicine_name,
    description,
    category,
    manufacturer,
    requires_prescription
)
VALUES
(
    'Omeprazole',
    'Used to reduce stomacsh acid and treat ulcers',
    'Gastric',
    'Dr Reddys',
    FALSE
);
----------

SELECT*FROM medicines;