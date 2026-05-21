


 CREATE TABLE carts (
 
    id SERIAL PRIMARY KEY,
 
    user_id INTEGER NOT NULL UNIQUE,
 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_cart_user
        FOREIGN KEY(user_id)
        REFERENCES users(id)
 
);
 
INSERT INTO carts (user_id)
VALUES (8);
 
INSERT INTO carts (user_id)
VALUES (9);
 
INSERT INTO carts (user_id)
VALUES (4);
 
INSERT INTO carts (user_id)
VALUES (2);
 
INSERT INTO carts (user_id)
VALUES (1);

 SELECT *FROM carts;

 
 DELETE FROM carts;
 INSERT INTO carts (user_id)
VALUES (8);




 