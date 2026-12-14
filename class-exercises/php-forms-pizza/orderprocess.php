<?php ob_start(); //hold all output so the redirect below still works! ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" type="text/css" href="assets/css/pizza.css" />
</head>
<body>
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
</body>

<div id ="container">
    <h2><?php echo $pageTitle; ?></h2>
    <?php
    $custName = $_POST['customerName'];
    $custId = $_POST['customerID'];
    $pizzaSize = $_POST['pizzaSize'];
    $toppings = $_POST['toppings']; //how many toppings did they pick?

    //put our an echo for us to see what they sent!

    echo "<h2>[Did They send in the correct data?<br/>"; //break so the name starts on its own line
    echo $custName . "'s id is: " . $custId;
    echo ']</h2>';

    //if name but no id then send back 

    if(empty($custId)){
        //they sent no custome id
        //send back!
        header("Location: orderform.php?name= Jenny ");
        exit; //stop here, dont run the rest
    }

    else{
        //if name and good id,do pizza
        switch($pizzaSize){
            case 'P':
                $pizzaCost = 3.99;
                $pizzaType = "Personal";
                break;

            case 'S':
                $pizzaCost = 7.99;
                $pizzaType = "Small";
                break;

            //expensive(added after class)
            case 'M':
                $pizzaCost = 13.99;
                $pizzaType = "Medium";
                break;

            case 'L':
                $pizzaCost = 16.99;
                $pizzaType = "Large";
                break;

            default:
                $pizzaCost =13.99;
                $pizzaType = "Medium";
                break;

        }

        //do toppings...
        switch($toppings){
            case '1':
                $toppingCost = 2.00;
                break;

            case '2':
                $toppingCost = 3.00;
                break;

            case '3':
                $toppingCost = 3.75;
                break;

            default:
                //no extra toppings therefore no extra cost!
                $toppingCost = 0;
                break;

        }

        //calculate tax 
        //tax goes on pizza + toppings now
        $taxAmount = ($pizzaCost + $toppingCost) * 0.08;
        //add it all up!
        $total = $pizzaCost + $toppingCost + $taxAmount;

        //drop out of php 
        ?>

        <div id ="reciept">
            Your delicious pizza order!
            <br/>
            Pizza price:

        <?php
        $fmt = numfmt_create ('en_US', NumberFormatter::CURRENCY);

        echo numfmt_format_currency($fmt, $pizzaCost,"USD");

        //ECHO out the tax then total cost 
        //show them what the toppings cost
        echo '<br/>Topping price: ';
        echo numfmt_format_currency($fmt, $toppingCost,"USD");

        //then the tax
        echo '<br/>Tax amount: ';
        echo numfmt_format_currency($fmt, $taxAmount,"USD");

        //and the grand total!
        echo '<br/>Total cost of your order is: ';
        echo numfmt_format_currency($fmt, $total,"USD");
        ?>
        </div> <!-- close the reciept div -->
    <?php } ?>

<?php
	include $path.'assets/inc/footer.php';
	?> 
</html>