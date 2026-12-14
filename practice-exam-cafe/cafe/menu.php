<?php
	$path = './';
	$pageTitle = "Campus Café - Menu";
	include $path . "assets/inc/header.php";
	require "../pinclude/.secrets/dbConn.php";
?>
	<h2>Menu</h2>
	<div class="cards">
	<?php
		$sql = "select id, name, category, price from menu_items order by category, name";
		// Execute the SQL query
		$result = $mysqli->query($sql);

		// Process the result set
		if ($result->num_rows > 0) {
			// Output data of each row
			while ($row = $result->fetch_assoc()) {
				echo "<div class='card'>";
				echo "<span class='badge'>$" . number_format($row['price'], 2) . "</span>";
				echo "<h3><a href='item.php?id=" . $row['id'] . "'>" . $row['name'] . "</a></h3>";
				echo "<p>" . $row['category'] . "</p>";
				echo "</div>";
			}
		} else {
			echo "0 results";
		}
	?>
	</div>

<?php
	include $path . "assets/inc/footer.php";
?>
