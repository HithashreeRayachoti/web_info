// ============================================================
// ISTE 240 - FORMS & VALIDATION (Weeks 4/5)
// HTML form pattern (same as the pizza order form):
//
// <form name="OrderForm" action="orderprocess.php" method="post"
//       onsubmit="return validateForm();">
//
// "return false" from validateForm() STOPS the submit.
// "return true" lets it go through to action="...".
// ============================================================


// ---------- THE CLASS VERSION (pizza.js) ----------
function validateFormSimple() {
	var x = document.forms["OrderForm"]["customerName"].value;
	if (x == null || x == "") {
		document.forms["OrderForm"]["customerName"].style.backgroundColor = "pink";
		return false;
	}
}


// ---------- FULL VALIDATION: check everything, show all errors ----------
// HTML for each field:
//   Name: <input type="text" name="customerName" id="customerName">
//         <span class="error" id="nameError"></span>
function validateForm() {
	var form = document.forms["OrderForm"];
	var valid = true;

	// reset old errors
	var inputs = form.getElementsByTagName("input");
	for (var i = 0; i < inputs.length; i++) {
		inputs[i].style.backgroundColor = "";
	}
	var errors = document.getElementsByClassName("error");
	for (var j = 0; j < errors.length; j++) {
		errors[j].innerHTML = "";
	}

	// 1. required text
	var name = form["customerName"].value.trim();
	if (name == "") {
		showError("customerName", "nameError", "Name is required");
		valid = false;
	}

	// 2. letters only
	if (name != "" && !/^[A-Za-z ]+$/.test(name)) {
		showError("customerName", "nameError", "Letters only");
		valid = false;
	}

	// 3. numeric only (like customerID)
	var id = form["customerID"].value;
	if (id == "" || isNaN(id)) {
		showError("customerID", "idError", "Numbers only please");
		valid = false;
	}

	// 4. number in a range
	var age = parseInt(form["age"].value);
	if (isNaN(age) || age < 18 || age > 99) {
		showError("age", "ageError", "Age must be 18-99");
		valid = false;
	}

	// 5. email
	var email = form["email"].value;
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		showError("email", "emailError", "Enter a valid email");
		valid = false;
	}
	// simple email check without regex:
	// if (email.indexOf("@") == -1 || email.indexOf(".") == -1) { ... }

	// 6. min length (password)
	var pw = form["password"].value;
	if (pw.length < 8) {
		showError("password", "pwError", "At least 8 characters");
		valid = false;
	}

	// 7. two fields match
	if (form["password"].value != form["confirm"].value) {
		showError("confirm", "confirmError", "Passwords don't match");
		valid = false;
	}

	// 8. radio button picked (name="pizzaSize")
	var sizes = form["pizzaSize"];
	var picked = false;
	for (var k = 0; k < sizes.length; k++) {
		if (sizes[k].checked) {
			picked = true;
		}
	}
	if (!picked) {
		document.getElementById("sizeError").innerHTML = "Pick a size";
		valid = false;
	}
	// get WHICH radio is picked:
	// var size = form["pizzaSize"].value;

	// 9. dropdown not left on the first "-- choose --" option (value="")
	if (form["state"].value == "") {
		document.getElementById("stateError").innerHTML = "Choose a state";
		valid = false;
	}
	// or: if (form["state"].selectedIndex == 0) { ... }

	// 10. checkbox must be checked (terms)
	if (!form["agree"].checked) {
		document.getElementById("agreeError").innerHTML = "You must agree";
		valid = false;
	}

	// 11. at least one checkbox in a group (name="toppings")
	var tops = document.getElementsByName("toppings");
	var count = 0;
	for (var m = 0; m < tops.length; m++) {
		if (tops[m].checked) count++;
	}
	if (count == 0) {
		document.getElementById("toppingError").innerHTML = "Pick at least one topping";
		valid = false;
	}

	// 12. zip code (5 digits) / phone (###-###-####)
	if (!/^\d{5}$/.test(form["zip"].value)) {
		showError("zip", "zipError", "5 digit zip");
		valid = false;
	}
	if (!/^\d{3}-\d{3}-\d{4}$/.test(form["phone"].value)) {
		showError("phone", "phoneError", "Format: 585-555-1234");
		valid = false;
	}

	return valid;   // false = stop submit
}

// turn the field pink, write the message, focus it
function showError(fieldName, spanId, message) {
	var field = document.forms["OrderForm"][fieldName];
	field.style.backgroundColor = "pink";
	document.getElementById(spanId).innerHTML = message;
	field.focus();
}


// ---------- VALIDATE WITHOUT SUBMITTING (button, not submit) ----------
// <input type="button" value="Check" onclick="checkOnly()">
function checkOnly() {
	if (validateForm()) {
		document.getElementById("formMsg").innerHTML = "Thanks! Everything looks good.";
		document.getElementById("formMsg").style.color = "green";
	}
}


// ---------- LIVE VALIDATION as you type ----------
// <input type="text" id="username" onkeyup="liveCheck(this)">
function liveCheck(input) {
	if (input.value.length < 3) {
		input.style.borderColor = "red";
	} else {
		input.style.borderColor = "green";
	}
}

// check a field when you leave it
// <input type="text" id="email" onblur="checkEmail(this)">
function checkEmail(input) {
	if (input.value.indexOf("@") == -1) {
		input.style.backgroundColor = "pink";
	} else {
		input.style.backgroundColor = "";
	}
}

// character counter for a textarea
// <textarea id="comment" onkeyup="countChars()" maxlength="200"></textarea> <span id="count">0</span>/200
function countChars() {
	document.getElementById("count").innerHTML = document.getElementById("comment").value.length;
}


// ---------- READING EVERY KIND OF FORM VALUE ----------
function readEverything() {
	var f = document.forms["OrderForm"];
	var text     = f["customerName"].value;
	var radio    = f["pizzaSize"].value;                 // value of checked radio
	var select   = f["state"].value;
	var selText  = f["state"].options[f["state"].selectedIndex].text;
	var checkbox = f["agree"].checked;
	var textarea = f["comments"].value;
	var many = [];
	var boxes = document.getElementsByName("toppings");
	for (var i = 0; i < boxes.length; i++) {
		if (boxes[i].checked) many.push(boxes[i].value);
	}
	alert(text + ", " + radio + ", " + select + ", " + many.join(", "));
}


// ---------- HTML5 BUILT-IN VALIDATION (no JS) ----------
// <input type="text"   name="n" required>
// <input type="email"  name="e" required>
// <input type="number" name="a" min="18" max="99">
// <input type="text"   name="z" pattern="[0-9]{5}" title="5 digit zip">
// <input type="text"   name="u" minlength="3" maxlength="20">
// <form novalidate>  turns the built-in checks OFF (so your JS runs)
// CSS:  input:invalid { border: 2px solid red; }   input:valid { border-color: green; }
