<?php
	// B1: page variables BEFORE the header include (header.php uses them)
	$path = './';
	$pageTitle = "RIT Club Hub - Home";
	include $path . "assets/inc/header.php";
?>

	<?php
		// B2: today's date
		echo "<h2>Welcome to the Club Hub!</h2>";
		echo "<p>Today is " . date("l, F j, Y") . ".</p>";

		// B4: greeting depends on the time
		$hour = date("G");   // 0-23
		if ($hour < 12) {
			echo "<p>Good morning!</p>";
		} else {
			echo "<p>Good afternoon!</p>";
		}
	?>

	<h3>Student Government Officers</h3>
	<ul>
	<?php
		// B3: loop through an array
		$officers = array("President" => "Jordan Lee", "Vice President" => "Priya Nair", "Treasurer" => "Sam Ortiz");
		foreach ($officers as $role => $name) {
			echo "<li><strong>$role:</strong> $name</li>";
		}
	?>
	</ul>

<?php
	include $path . "assets/inc/footer.php";
?>
