// Hithashree Rayachoti
// ISTE240 Exercise 5 
// all my functions for 5a - 5e are in here

// ans 5a
// moves the text 10px to the right every time you click the button
function moveText() {
	var myText = document.getElementById("mover");
	myText.style.left = (parseInt(myText.style.left) + 10) + "px";
}

// ans 5b
// counts all the input elements in the form and how many of them are type text
function howmany() {
	var myForm = document.getElementById("regForm");
	var allInputs = myForm.getElementsByTagName("input");
	var textCount = 0;
	for (var i = 0; i < allInputs.length; i++) {
		if (allInputs[i].type == "text") {
			textCount++;
		}
	}
	alert("Total inputs: " + allInputs.length + "\nText inputs: " + textCount);
}

// ans 5c
// changes the background color of this exercise's div to the color picked in the dropdown
function colorchanger() {
	var selectedColor = document.getElementById("mySelect").value;
	document.getElementById("colorDiv").style.backgroundColor = selectedColor;
}

// ans 5d
// when you hover over the text it changes to the color picked in the 5c dropdown
function hoverColor() {
	var selectedColor = document.getElementById("mySelect").value;
	document.getElementById("rb").style.color = selectedColor;
}

// ans 5e
// multiplies the 2 numbers and puts the answer using text node
// have to use parseInt cause input values are strings
function multiply() {
	var num1 = parseInt(document.getElementById("firstoperand").value);
	var num2 = parseInt(document.getElementById("secondoperand").value);
	var answer = document.createTextNode(num1 * num2);
	document.getElementById("result").appendChild(answer);
}

// divides the first number by the second one and puts it in a text node
function divide() {
	var num1 = parseInt(document.getElementById("firstoperand").value);
	var num2 = parseInt(document.getElementById("secondoperand").value);
	var answer = document.createTextNode(num1/ num2);
	document.getElementById("result").appendChild(answer);
}
