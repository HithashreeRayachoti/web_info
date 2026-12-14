<?php
	$path = './';
	$pageTitle = "Campus Café";
	include $path . "assets/inc/header.php";
?>

        <h2>Welcome</h2> 
		<p>Today is <?php echo date("l, F j, Y"); ?></p> 
		<h3>Opening hours</h3>
		<ul>
			<?php
		$hours = array("Mon-Fri" => "7am - 8pm", "Saturday" => "9am - 5pm", "Sunday" => "Closed");

		foreach ($hours as $day => $time) {
			echo "<li><b>$day:</b> $time</li>";
		}
	?>
	  	</ul>

	<!-- ============ STEP 9: DOM + DHTML (functions are in assets/js/script.js) ============ -->

	<!-- 9a: show / hide - inline display:none so the first check in toggleSpecial() reads "none"
	     https://www.w3schools.com/howto/howto_js_toggle_hide_show.asp -->
	<h3>Today's special</h3>
	<button onclick="toggleSpecial()">Reveal special</button>
	<div id="special" style="display: none;">Pumpkin Latte 🎃</div>

	<!-- 9b: add / remove tips + count
	     https://www.w3schools.com/howto/howto_js_todolist.asp -->
	<h3>Customer tips</h3>
	<input type="text" id="tipInput">
	<button onclick="addTip()">Add tip</button>
	<p id="tipError" class="error"></p>
	<ul id="tipList"></ul>
	<p>Tips: <span id="tipCount">0</span></p>

	<!-- 9c: moving cup - inline position + left:0px so JS has a starting number
	     https://www.w3schools.com/js/js_htmldom_animate.asp -->
	<h3>Coffee run</h3>
	<div id="cup" style="position: relative; left: 0px; font-size: 40px; width: 50px;">☕</div>
	<button onclick="startCup()">Start</button>
	<button onclick="stopCup()">Stop</button>


<?php
	include $path . "assets/inc/footer.php";
?>
