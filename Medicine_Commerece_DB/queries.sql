

SELECT
    pharmacies.pharmacy_name,
    medicines.medicine_name,
    inventory.stock_quantity,
    inventory.price
 
FROM inventory
 
JOIN pharmacies
ON inventory.pharmacy_id = pharmacies.id
 
JOIN medicines
ON inventory.medicine_id = medicines.id;


SELECT
    pharmacies.pharmacy_name,
    medicines.medicine_name,
    inventory.stock_quantity,
    inventory.price
 
FROM inventory
 
JOIN pharmacies
ON inventory.pharmacy_id = pharmacies.id
 
JOIN medicines
ON inventory.medicine_id = medicines.id
WHERE inventory.stock_quantity>30;


SELECT* FROM  medicines WHERE medicine_name LIKE'%olo%';


SELECT
    medicines.medicine_name,
    inventory.price
 
FROM inventory
 
JOIN medicines
ON inventory.medicine_id = medicines.id
ORDER BY inventory.price ASC;


SELECT*FROM medicines LIMIT 2;

--  this is called paginization
 