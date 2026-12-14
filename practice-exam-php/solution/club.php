<?php
	$path = './';
	$pageTitle = "RIT Club Hub - Club";
	include $path . "assets/inc/header.php";
	require "../pinclude/.secrets/dbConn.php";   // secured login on web01 (gives $mysqli)
?>

	<?php
		// C3: get ONE club using the id from the URL (prepared, "i" = integer)
		$id = isset($_GET['id']) ? $_GET['id'] : 0;

		$stmt = $mysqli->prepare("select name, room, meets, description from clubs where id = ?");
		$stmt->bind_param("i", $id);
		$stmt->execute();
		$result = $stmt->get_result();
		$club = $result->fetch_assoc();
		$stmt->close();

		if (!$club) {
			echo "<p class='error'>Club not found.</p>";
		} else {
			echo "<h2>" . htmlspecialchars($club['name']) . "</h2>";
			echo "<p><strong>Room:</strong> " . htmlspecialchars($club['room']) . "<br>";
			echo "<strong>Meets:</strong> " . htmlspecialchars($club['meets']) . "</p>";
			echo "<p>" . htmlspecialchars($club['description']) . "</p>";

			// E2: count the members
			$stmt = $mysqli->prepare("select count(*) as total from members where club_id = ?");
			$stmt->bind_param("i", $id);
			$stmt->execute();
			$total = $stmt->get_result()->fetch_assoc()['total'];
			$stmt->close();
			echo "<h3>Members ($total)</h3>";

			// C4: list the members of this club
			$stmt = $mysqli->prepare("select first_name, last_name, `year` from members where club_id = ? order by last_name");
			$stmt->bind_param("i", $id);
			$stmt->execute();
			$result = $stmt->get_result();

			if ($result->num_rows == 0) {
				echo "<p>No members yet. <a href='join.php'>Be the first!</a></p>";
			} else {
				echo "<ul>";
				while ($row = $result->fetch_assoc()) {
					echo "<li>" . htmlspecialchars($row['first_name'] . " " . $row['last_name']) . " (year " . $row['year'] . ")</li>";
				}
				echo "</ul>";
			}
			$stmt->close();
		}
	?>

	<p><a href="clubs.php">&laquo; Back to all clubs</a></p>

<?php
	include $path . "assets/inc/footer.php";
?>
