CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100),
    email VARCHAR(100),
    password TEXT
);

INSERT INTO users (full_name, email, password)
VALUES ('Arun', 'arun@gmail.com', '12345');
INSERT INTO users (full_name, email, password)
VALUES ('Ram', 'Ram@gmail.com', 'Ram123');
INSERT INTO users (full_name, email, password)
VALUES ('Ranga', 'Ranga@gmail.com', 'Ranga123');
INSERT INTO users (full_name, email, password)
VALUES ('Edwin', 'Edwin@gmail.com', 'Edwin123');
INSERT INTO users (full_name, email, password)
VALUES ('Priya', 'priya@gmail.com', 'Sriya123');
INSERT INTO users (full_name, email, password)
VALUES ('Seetha', 'seetha@gmail.com', 'Seetha123');




DROP TABLE users;


CREATE TABLE users (
 
    id SERIAL PRIMARY KEY,
 
    full_name VARCHAR(100) NOT NULL,
 
    email VARCHAR(150) UNIQUE NOT NULL,
 
    password_hash TEXT NOT NULL,
 
    role VARCHAR(20) DEFAULT 'user',
 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
 
);


INSERT INTO users
(full_name, email, password_hash)
VALUES
('Arun', 'arun@gmail.com', 'arun12345');

INSERT INTO users
(full_name, email, password_hash)
VALUES
('Ram', 'ram@gmail.com', 'ram12345');

INSERT INTO users
(full_name, email, password_hash)
VALUES
('Seetha', 'seetha@gmail.com', 'seetha12345');
INSERT INTO users
(full_name, email, password_hash)
VALUES
('Ranga', 'ranga@gmail.com', 'ranga12345');

SELECT* FROM users;
 