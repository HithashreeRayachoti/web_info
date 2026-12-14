<?php
	$path = './';
	$pageTitle = "RIT Club Hub - Join";
	include $path . "assets/inc/header.php";
	require "../pinclude/.secrets/dbConn.php";   // secured login on web01 (gives $mysqli)

	// D2: keep what they typed (sticky form), empty the first time
	$first = isset($_POST['first_name']) ? trim($_POST['first_name']) : "";
	$last  = isset($_POST['last_name'])  ? trim($_POST['last_name'])  : "";
	$email = isset($_POST['email'])      ? trim($_POST['email'])      : "";
	$year  = isset($_POST['year'])       ? $_POST['year']    : "";
	$club  = isset($_POST['club_id'])    ? $_POST['club_id'] : "";

	$errors = array();
	$success = "";

	if ($_SERVER['REQUEST_METHOD'] == "POST") {
		// D3: server-side validation
		if ($first == "") { $errors[] = "First name is required."; }
		if ($last == "")  { $errors[] = "Last name is required."; }
		if (!filter_var($email, FILTER_VALIDATE_EMAIL)) { $errors[] = "Enter a valid email."; }
		if ($year < 1 || $year > 4) { $errors[] = "Pick your year."; }
		if ($club == "") { $errors[] = "Pick a club."; }

		// D4: no errors -> insert with a prepared statement
		if (count($errors) == 0) {
			$stmt = $mysqli->prepare("insert into members (first_name, last_name, email, `year`, club_id) values (?, ?, ?, ?, ?)");
			$stmt->bind_param("sssii", $first, $last, $email, $year, $club);
			if ($stmt->execute()) {
				// D5: success message with the new id
				$success = "Welcome, " . htmlspecialchars($first) . "! Your member number is " . $mysqli->insert_id . ".";
				$success .= " <a href='club.php?id=" . (int)$club . "'>See your club</a>";
				// clear the form
				$first = $last = $email = $year = $club = "";
			} else {
				$errors[] = "Database error: " . $stmt->error;
			}
			$stmt->close();
		}
	}
?>

	<h2>Join a Club</h2>

	<?php
		if ($success != "") {
			echo "<p class='success'>$success</p>";
		}
		if (count($errors) > 0) {
			echo "<ul class='error'>";
			foreach ($errors as $e) {
				echo "<li>$e</li>";
			}
			echo "</ul>";
		}
	?>

	<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="post">
		<p>First name: <input type="text" name="first_name" value="<?php echo htmlspecialchars($first); ?>"></p>
		<p>Last name: <input type="text" name="last_name" value="<?php echo htmlspecialchars($last); ?>"></p>
		<p>Email: <input type="text" name="email" value="<?php echo htmlspecialchars($email); ?>"></p>
		<p>Year:
			<select name="year">
				<option value="">-- Choose --</option>
				<?php
					for ($y = 1; $y <= 4; $y++) {
						$sel = ($year == $y) ? " selected" : "";
						echo "<option value='$y'$sel>$y</option>";
					}
				?>
			</select>
		</p>
		<p>Club:
			<select name="club_id">
				<option value="">-- Choose --</option>
				<?php
					// D1: build the dropdown from the database
					$result = $mysqli->query("select id, name from clubs order by name");
					while ($row = $result->fetch_assoc()) {
						$sel = ($club == $row['id']) ? " selected" : "";
						echo "<option value='" . $row['id'] . "'$sel>" . htmlspecialchars($row['name']) . "</option>";
					}
				?>
			</select>
		</p>
		<p><input type="submit" value="Join"></p>
	</form>

<?php
	include $path . "assets/inc/footer.php";
?>
