// Hithashree Rayachoti
// 10/4/2026
// ISTE240 Exercise 4 - JavaScript Part 1
// all my functions for 4a - 4e are in here

// 4a
// changes the color and font size of the paragraph
function jsStyle() {
	var myPara = document.getElementById("text");
	myPara.style.color = "blue";
	myPara.style.fontSize = "24px";
}

// 4b
// gets the first and last name from the form and shows them in an alert
function getFormValues() {
	var firstName = document.getElementById("fname").value;
	var lastName = document.getElementById("lname").value;
	alert(firstName + " " + lastName);
}

// 4c
// counts how many options are in the select and shows it in an alert
function getOptions() {
	var allOptions = document.getElementsByTagName("option");
	alert("There are " + allOptions.length + " options");
}

// 4d
// turns the sentence red when the mouse goes over it
function turnRed() {
	document.getElementById("rb").style.color = "red";
}

// turns it back to black when the mouse leaves
function turnBlack() {
	document.getElementById("rb").style.color = "black";
}

// 4e
// multiplies the 2 numbers and puts the answer in the span
// have to use parseInt because input values are strings
function multiply() {
	var num1 = parseInt(document.getElementById("firstoperand").value);
	var num2 = parseInt(document.getElementById("secondoperand").value);
	document.getElementById("result").innerHTML = num1 * num2;
}

// divides the first number by the second one
function divide() {
	var num1 = parseInt(document.getElementById("firstoperand").value);
	var num2 = parseInt(document.getElementById("secondoperand").value);
	document.getElementById("result").innerHTML = num1 / num2;
}
