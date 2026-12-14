<?php
	// order.php - order form that posts to ITSELF
	// top to bottom: read form -> check -> save -> show form -> recent orders

	$path = './';
	$pageTitle = "Campus Café - Order";
	include $path . "assets/inc/header.php";

	// secured login on web01 -> gives $mysqli  (../ = up to public_html/)
	require "../pinclude/.secrets/dbConn.php";

	// ---------- 1. READ THE FORM ----------
	// first visit: nothing sent yet, so use "" (empty)
	// $_POST['x'] = value of the input with name="x"
	// https://www.w3schools.com/php/php_forms.asp
	$name = isset($_POST['customer_name']) ? trim($_POST['customer_name']) : "";
	$item = isset($_POST['item_id'])       ? $_POST['item_id']              : "";
	$qty  = isset($_POST['quantity'])      ? trim($_POST['quantity'])       : "";
	$errors = array();      // error messages go in here
	$success = "";          // thank-you message

	// ---------- 2. CHECK + SAVE (only when the form was submitted) ----------
	if ($_SERVER['REQUEST_METHOD'] == "POST") {

		// PHP (server-side) validation
		// https://www.w3schools.com/php/php_form_required.asp
		if ($name == "") { $errors[] = "Name is required."; }
		if ($item == "") { $errors[] = "Choose an item."; }
		// ctype_digit = only digits (no "abc", no "2.5")
		if (!ctype_digit($qty) || $qty < 1 || $qty > 10) { $errors[] = "Quantity must be 1-10."; }

		if (count($errors) == 0) {
			// PREPARED INSERT: user input -> ? placeholders, never put $name in the SQL string
			// https://www.w3schools.com/php/php_mysql_prepared_statements.asp
			$stmt = $mysqli->prepare("insert into orders (customer_name, item_id, quantity) values (?, ?, ?)");

			// "sii" = string, int, int   -> 3 ? = 3 letters = 3 variables
			// https://www.php.net/manual/en/mysqli-stmt.bind-param.php
			$stmt->bind_param("sii", $name, $item, $qty);

			if ($stmt->execute()) {
				// insert_id = the auto-increment id just created  (W3Schools "last inserted id")
				// https://www.w3schools.com/php/php_mysql_insert_lastid.asp
				$success = "Thanks " . htmlspecialchars($name) . "! Order #" . $mysqli->insert_id . " placed.";
				$name = $item = $qty = "";      // clear the form after saving
			} else {
				$errors[] = "Error: " . $stmt->error;
			}
			$stmt->close();
		}
	}
?>
	<h2>Place an order</h2>

	<?php
		// green success / red errors  (.success and .error are in style.css)
		if ($success != "") { echo "<p class='success'>$success</p>"; }
		foreach ($errors as $e) { echo "<p class='error'>$e</p>"; }
	?>

	<!-- ---------- 3. THE FORM ----------
	     action="order.php" = send back to this same page
	     each name="..." must match a $_POST['...'] above
	     value = PHP echo of the variable = sticky form (keeps what was typed after an error)
	     https://www.w3schools.com/php/php_form_complete.asp
	     onsubmit = run validateOrder() in script.js BEFORE sending; false = do not send (Step 8) -->
	<form name="orderForm" action="order.php" method="post" onsubmit="return validateOrder();">
		<p>Name: <input type="text" name="customer_name" value="<?php echo htmlspecialchars($name); ?>">
			<span class="error" id="nameError"></span></p>

		<p>Item:
			<select name="item_id">
				<option value="">-- Choose --</option>
				<?php
					// dropdown built from the database: same loop as menu.php, but <option> tags
					// value = id (what gets saved), text = name (what the user sees)
					$result = $mysqli->query("select id, name from menu_items order by name");
					while ($row = $result->fetch_assoc()) {
						$sel = ($item == $row['id']) ? " selected" : "";     // keep the choice after an error
						echo "<option value='" . $row['id'] . "'$sel>" . htmlspecialchars($row['name']) . "</option>";
					}
				?>
			</select>
			<span class="error" id="itemError"></span></p>

		<p>Quantity: <input type="text" name="quantity" size="3" value="<?php echo htmlspecialchars($qty); ?>">
			<span class="error" id="qtyError"></span></p>

		<p><input type="submit" value="Place order"></p>
	</form>

	<!-- ---------- 4. RECENT ORDERS ----------
	     orders only stores item_id (a number) -> JOIN menu_items to get the name
	     o / m = short nicknames for the 2 tables
	     https://www.w3schools.com/sql/sql_join_inner.asp
	     https://www.w3schools.com/php/php_mysql_select_limit.asp -->
	<h3>Recent orders</h3>
	<ul>
	<?php
		$recent = $mysqli->query("select o.customer_name, o.quantity, m.name
		                          from orders o join menu_items m on o.item_id = m.id
		                          order by o.id desc limit 5");
		if ($recent->num_rows == 0) {
			echo "<li>No orders yet.</li>";
		}
		while ($row = $recent->fetch_assoc()) {
			echo "<li>" . htmlspecialchars($row['customer_name']) . " – " . $row['quantity'] . " × " . htmlspecialchars($row['name']) . "</li>";
		}
	?>
	</ul>

<?php
	include $path . "assets/inc/footer.php";
?>
