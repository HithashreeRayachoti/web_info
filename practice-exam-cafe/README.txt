ISTE 240 - Practical (Mock)
Time: 90 minutes. Open notes / open internet. No AI.

Publish the cafe folder to your web space so it runs at:
https://web01.gccis.rit.edu/~<username>/cafe/
Database login must come from your secured pinclude file.

DATABASE
1. Import database/menu.sql.
2. Create table orders: id (PK, auto increment), customer_name (max 50, required),
   item_id (required), quantity (required), order_time (defaults to current time).

SITE
3. All pages use the header and footer and have their own page title.
   Nav links to Home, Menu, Order. Footer shows the current year.
4. index.php: welcome heading and today's date. Display the opening hours
   from a PHP array.
5. menu.php: all menu items from the database (category, then name) as cards,
   3 per row. Price always shows 2 decimals. Each name links to that item's page.
6. item.php: shows one item by its id. Handle an id that does not exist.
7. order.php: order form (name, item, quantity 1-10). Item list comes from the database.
   Validate on the client AND the server. Save valid orders using a prepared statement.
   Confirm the order with its order number. Show the 5 most recent orders
   (customer, quantity, item name).

STYLE
8. Header stays at the top of the window. Heading animates in when the page loads.
9. Each menu card shows its price in the top-right corner. Cards react on hover
   with a smooth transition.
10. Responsive: 2 columns on tablets, 1 column and stacked navigation on phones.

INTERACTION (index.php)
11. Button reveals / hides today's special.
12. Users can add tips to a list and remove them. Show the number of tips.
13. An element moves across the page and back with start / stop controls.

BONUS
14. Search menu items by name.
