<?php
	$path = './';
	$pageTitle = "RIT Club Hub - All Clubs";
	include $path . "assets/inc/header.php";
	require "../pinclude/.secrets/dbConn.php";   // secured login on web01 (gives $mysqli)
?>

	<h2>All Clubs</h2>

	<!-- E1: search form (GET, posts to itself) -->
	<form action="clubs.php" method="get">
		Search: <input type="text" name="q" value="<?php if (isset($_GET['q'])) echo htmlspecialchars($_GET['q']); ?>">
		<input type="submit" value="Search">
		<a href="clubs.php">Show all</a>
	</form>
	<br>

	<?php
		if (!empty($_GET['q'])) {
			// E1: search with a prepared statement. The % goes in the VARIABLE, not the SQL
			$search = "%" . $_GET['q'] . "%";
			$stmt = $mysqli->prepare("select id, name, room, meets from clubs where name like ? order by name");
			$stmt->bind_param("s", $search);
			$stmt->execute();
			$result = $stmt->get_result();
		} else {
			// C1: no user input, so a plain query is fine
			$result = $mysqli->query("select id, name, room, meets from clubs order by name");
		}

		// C2: nothing found
		if ($result->num_rows == 0) {
			echo "<p>No clubs found.</p>";
		} else {
			echo "<table>";
			echo "<tr><th>Club</th><th>Room</th><th>Meets</th></tr>";
			while ($row = $result->fetch_assoc()) {
				echo "<tr>";
				echo "<td><a href='club.php?id=" . $row['id'] . "'>" . htmlspecialchars($row['name']) . "</a></td>";
				echo "<td>" . htmlspecialchars($row['room']) . "</td>";
				echo "<td>" . htmlspecialchars($row['meets']) . "</td>";
				echo "</tr>";
			}
			echo "</table>";
			echo "<p>" . $result->num_rows . " club(s)</p>";
		}
	?>

<?php
	include $path . "assets/inc/footer.php";
?>
