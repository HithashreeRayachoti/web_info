<?php
	// item.php - shows ONE menu item, picked by the id in the address
	// e.g. item.php?id=3  (the links on menu.php add the ?id= for each card)

	$path = './';
	$pageTitle = "Campus Café - Item";          // set BEFORE the header include (header echoes it)
	include $path . "assets/inc/header.php";

	// secured login file on web01 -> gives us $mysqli
	// ../ = up from cafe/ to public_html/   (see DEPLOY_STEPS.md section 1)
	require "../pinclude/.secrets/dbConn.php";

	// 1. READ THE ID from the address (?id=3)
	//    if there is no ?id= at all, use 0 (no item has id 0 -> "not found")
	//    $_GET: https://www.w3schools.com/php/php_superglobals_get.asp
	$id = isset($_GET['id']) ? $_GET['id'] : 0;

	// 2. PREPARED SELECT - the id comes from the user, so use ? + bind_param
	//    prepared statements: https://www.w3schools.com/php/php_mysql_prepared_statements.asp
	//    get_result example:  https://www.php.net/manual/en/mysqli-stmt.get-result.php
	$stmt = $mysqli->prepare("select name, category, price, description from menu_items where id = ?");

	//    "i" = integer (one letter per ?)
	//    type letters: https://www.php.net/manual/en/mysqli-stmt.bind-param.php
	$stmt->bind_param("i", $id);
	$stmt->execute();

	//    get_result() = the rows, fetch_assoc() = the first (only) row, or null if none
	$item = $stmt->get_result()->fetch_assoc();
	$stmt->close();

	// 3. SHOW IT, or "not found" if no row came back
	if (!$item) {
		echo "<p class='error'>Item not found.</p>";
	} else {
		// htmlspecialchars = print database text safely
		// https://www.php.net/manual/en/function.htmlspecialchars.php
		echo "<h2>" . htmlspecialchars($item['name']) . "</h2>";
		echo "<p><b>Category:</b> " . htmlspecialchars($item['category']) . "</p>";

		// number_format(x, 2) = always 2 decimals (4.5 -> 4.50)
		// https://www.w3schools.com/php/func_string_number_format.asp
		echo "<p><b>Price:</b> $" . number_format($item['price'], 2) . "</p>";
		echo "<p>" . htmlspecialchars($item['description']) . "</p>";
	}
?>
	<!-- plain HTML: link back to the full menu -->
	<p><a href="menu.php">&laquo; Back to menu</a></p>

<?php
	include $path . "assets/inc/footer.php";
?>
