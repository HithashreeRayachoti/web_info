<?php
	//connection to the db
	$mysqli = new mysqli("localhost", "YOUR_DB_USER", "YOUR_DB_PASSWORD", "YOUR_DB_NAME");

	//checks if they typed a name
	if(!empty($_POST['fName'])){
		$stmt = $mysqli->prepare("insert into comments(`from`,message) values(?,?)");
		//bind the vars
		$stmt->bind_param("ss", $_POST['fName'], $_POST['comment']);
		//execution
		$stmt->execute();
		$stmt->close();
	}
?>
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<title>240 Comments</title>
</head>
<body>
	<h3>What do you think?</h3>
	<ul>
	<?php
		//grab all the comments 
		$result = $mysqli->query("select * from comments");
		while($row = $result->fetch_assoc()){
			echo "<li><strong>" . $row['from'] . ":</strong> " . $row['message'] . " @ " . $row['date'] . "</li>";
		}
	?>
	</ul>

	<hr/>

	<h3>What do you have to say?</h3>
	<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="POST">
		<div>
			First name:
			<input type="text" name="fName" size="30" />
		</div>
		<div>
			<textarea name="comment" placeholder="say what?"></textarea>
		</div>
		<div>
			<input type="submit" value="Add to the List" />
		</div>
	</form>
</body>
</html>
