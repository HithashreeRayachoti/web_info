// ISTE 240 Practice Practical - SOLUTION


// ===== PART D: DOM MANIPULATION =====

// D1 + D2 + D3
function addEvent() {
	var input = document.getElementById("eventInput");
	var msg = document.getElementById("eventMsg");
	var text = input.value.trim();

	if (text == "") {
		msg.innerHTML = "Please type an event";
		msg.style.color = "red";
		return;
	}
	msg.innerHTML = "";

	var li = document.createElement("li");
	li.appendChild(document.createTextNode(text));
	li.onclick = function() {          // D2 click to remove
		this.parentNode.removeChild(this);
		updateCount();
	};
	document.getElementById("eventList").appendChild(li);

	input.value = "";
	updateCount();
}

// D3
function updateCount() {
	var count = document.getElementById("eventList").getElementsByTagName("li").length;
	document.getElementById("eventCount").innerHTML = count;
}

// D4
function changeTheme() {
	var color = document.getElementById("themeSelect").value;
	document.getElementById("eventSection").style.backgroundColor = color;
}

// D5
function highlightAll() {
	var items = document.getElementById("eventList").getElementsByTagName("li");
	for (var i = 0; i < items.length; i++) {
		items[i].style.fontWeight = "bold";
		items[i].style.backgroundColor = "yellow";
	}
}


// ===== PART E: DHTML =====

// E1
function step(amount) {
	var box = document.getElementById("box");
	pos = parseInt(box.style.left) + amount;
	box.style.left = pos + "px";
}

// E2 + E3
var timer = null;
var pos = 0;
var direction = 1;

function startMove() {
	if (timer != null) return;        // already running
	pos = parseInt(document.getElementById("box").style.left);
	timer = setInterval(function() {
		pos = pos + 5 * direction;
		if (pos >= 400) {
			pos = 400;
			direction = -1;
		} else if (pos <= 0) {
			pos = 0;
			direction = 1;
		}
		document.getElementById("box").style.left = pos + "px";
	}, 20);
}

function stopMove() {
	clearInterval(timer);
	timer = null;
}

// E4
function toggleDetails() {
	var d = document.getElementById("details");
	if (d.style.display == "none") {
		d.style.display = "block";
	} else {
		d.style.display = "none";
	}
}

// E5
function randomColor() {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	return "rgb(" + r + "," + g + "," + b + ")";
}
function hoverOn() {
	document.getElementById("hoverText").style.color = randomColor();
}
function hoverOff() {
	document.getElementById("hoverText").style.color = "black";
}


// ===== PART F: FORM & VALIDATION =====

function validateForm() {
	var form = document.forms["signupForm"];
	var valid = true;

	// F7 clear old errors
	var inputs = form.getElementsByTagName("input");
	for (var i = 0; i < inputs.length; i++) {
		inputs[i].style.backgroundColor = "";
	}
	var errors = document.getElementsByClassName("error");
	for (var j = 0; j < errors.length; j++) {
		errors[j].innerHTML = "";
	}
	document.getElementById("formMsg").innerHTML = "";

	// F1 name
	var name = form["fullName"].value.trim();
	if (name == "") {
		fieldError("fullName", "nameError", "Name is required");
		valid = false;
	} else if (!/^[A-Za-z ]+$/.test(name)) {
		fieldError("fullName", "nameError", "Letters and spaces only");
		valid = false;
	}

	// F2 email
	var email = form["email"].value.trim();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		fieldError("email", "emailError", "Enter a valid email");
		valid = false;
	}

	// F3 age
	var ageText = form["age"].value.trim();
	var age = parseInt(ageText);
	if (ageText == "" || isNaN(ageText) || age < 18 || age > 99) {
		fieldError("age", "ageError", "Age must be 18-99");
		valid = false;
	}

	// F4 radio
	var years = form["year"];
	var picked = false;
	for (var k = 0; k < years.length; k++) {
		if (years[k].checked) {
			picked = true;
		}
	}
	if (!picked) {
		document.getElementById("yearError").innerHTML = "Pick your year";
		valid = false;
	}

	// F5 select
	if (form["major"].value == "") {
		document.getElementById("majorError").innerHTML = "Choose a major";
		valid = false;
	}

	// F6 checkbox
	if (!form["agree"].checked) {
		document.getElementById("agreeError").innerHTML = "You must agree";
		valid = false;
	}

	// F8 success message, still don't submit
	if (valid) {
		var msg = document.getElementById("formMsg");
		msg.innerHTML = "Thanks, " + name + "! You're registered.";
		msg.style.color = "green";
	}
	return false;
}

function fieldError(fieldName, spanId, message) {
	document.forms["signupForm"][fieldName].style.backgroundColor = "pink";
	document.getElementById(spanId).innerHTML = message;
}
