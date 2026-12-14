<!DOCTYPE html>
<html lang="en">
<head>
	<title></title>
	<link rel="stylesheet" type="text/css" href="assets/css/pizza.css" />
	<script type="text/javascript" src="assets/script/pizza.js"></script>
</head>
<body>

	<div id="wrapper">

	<h1>Eat more Pizza!</h1>
	<p><img src="assets/img/hotpizza.png"></p>

	<?php
	
		/*
		modular site 
			-slice up the page (header/footer/nav)
			-set up the title or any navigation page var 
			-$path variable (where is this page from the root of the site)
		*/
		$path='./';
		$pageTitle = "Order more pizza";
		//include the header
		include $path."assets/inc/header.php";

	?>
	<div id="container">
		<h2><?php echo $pageTitle; ?></h2>
	
		<form name="OrderForm" action="orderprocess.php"  onsubmit="return validateForm();" method="post">
			<p>Name:  <input type="text" name="customerName" <?php if(isset($_GET['name'])){
				echo 'value="'.$_GET['name'].'"';
				}?> /></p>
			<p>ID:  <input type="text"  name="customerID" <?php if(isset($_GET['name'])){
				echo 'style="background-color:pink;" autofocus';
				} ?>  />[Numeric only please]</p>
			<p> Check the size of Pizza you would like to order:<br />
				<input type="radio" name ="pizzaSize" value = "P" id="personal"/><label for="personal">Personal<label><br/>
				<input type="radio" name ="pizzaSize" value = "S" id="small"/><label for="small">Small<label><br/>
				<input type="radio" name ="pizzaSize" value = "M"  id="medium" checked="true"/><label for="medium">Medium<label><br/>
				<input type="radio" name ="pizzaSize" value = "L"  id="large"/><label for="large">Large<label>
			</p>
			<!-- (newly added code) toppings! picking how many and no extra is checked automatically -->
			<p> Select the number of toppings you want on your pizza:<br />
				<input type="radio" name ="toppings" value = "0" id="none" checked="true"/><label for="none">No Extra Toppings</label><br/>
				<input type="radio" name ="toppings" value = "1" id="one"/><label for="one">One Topping</label><br/>
				<input type="radio" name ="toppings" value = "2" id="two"/><label for="two">Two Toppings</label><br/>
				<input type="radio" name ="toppings" value = "3" id="three"/><label for="three">Three Toppings</label>
			</p>
			<p>
				<input type="submit"  name="Submit"  value=" Send Form"  />
			</p>
		</form>
	</div>


	<?php
	include $path.'assets/inc/footer.php';
	?> 

	<footer>Hitha's Pizza Shoppe &reg;</footer>
</body>
</html>