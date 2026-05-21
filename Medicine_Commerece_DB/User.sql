
CREATE TABLE users (
 
    id SERIAL PRIMARY KEY,
 
    full_name VARCHAR(100) NOT NULL,
 
    email VARCHAR(150) UNIQUE NOT NULL,
 
    password_hash TEXT NOT NULL,
 
    role VARCHAR(20) DEFAULT 'user',
 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
 
);

UPDATE users

SET role='admin'

WHERE email='arunkumar@gmail.com';

SELECT* FROM users;