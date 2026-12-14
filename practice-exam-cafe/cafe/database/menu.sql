DROP TABLE IF EXISTS menu_items;
CREATE TABLE menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  category VARCHAR(20) NOT NULL,
  price DECIMAL(5,2) NOT NULL,
  description TEXT
);
INSERT INTO menu_items (name, category, price, description) VALUES
 ('Latte', 'Drinks', 4.50, 'Espresso with steamed milk.'),
 ('Cold Brew', 'Drinks', 4.25, 'Steeped for 18 hours.'),
 ('Chai', 'Drinks', 3.95, 'Spiced tea with milk.'),
 ('Bagel', 'Food', 2.75, 'Plain, sesame or everything.'),
 ('Garbage Plate', 'Food', 9.99, 'A Rochester classic.'),
 ('Brownie', 'Dessert', 3.25, 'Fudgy chocolate brownie.');
