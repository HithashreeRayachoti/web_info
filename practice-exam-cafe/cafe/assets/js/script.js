// Campus Cafe

// ============================================================
// STEP 8 - order form validation (runs BEFORE the form is sent)
// order.php:  <form name="orderForm" ... onsubmit="return validateOrder();">
// return false = form is NOT sent, return true = form is sent
// https://www.w3schools.com/js/js_validation.asp
// ============================================================
function validateOrder() {
	// find the form by its name, then each field by its name="..."
	var form = document.forms["orderForm"];
	var valid = true;            // assume OK until something fails

	// 1. clear old errors (so fixing a field removes its message)
	form["customer_name"].style.backgroundColor = "";
	form["quantity"].style.backgroundColor = "";
	document.getElementById("nameError").innerHTML = "";
	document.getElementById("itemError").innerHTML = "";
	document.getElementById("qtyError").innerHTML = "";

	// 2. name required (.trim() removes spaces, so "   " counts as empty)
	if (form["customer_name"].value.trim() == "") {
		form["customer_name"].style.backgroundColor = "pink";
		document.getElementById("nameError").innerHTML = "Name is required";
		valid = false;           // don't return yet -> show ALL errors at once
	}

	// 3. item chosen (the "-- Choose --" option has value="")
	if (form["item_id"].value == "") {
		document.getElementById("itemError").innerHTML = "Choose an item";
		valid = false;
	}

	// 4. quantity: whole number from 1 to 10
	//    /^\d+$/ = only digits   https://www.w3schools.com/jsref/jsref_regexp_test.asp
	//    parseInt turns "5" into 5  https://www.w3schools.com/jsref/jsref_parseint.asp
	var qty = form["quantity"].value.trim();
	if (!/^\d+$/.test(qty) || parseInt(qty) < 1 || parseInt(qty) > 10) {
		form["quantity"].style.backgroundColor = "pink";
		document.getElementById("qtyError").innerHTML = "Enter 1-10";
		valid = false;
	}

	// 5. the answer: false = stop, true = send to order.php
	return valid;
}

// ============================================================
// STEP 9 - home page interaction (index.php)
// pattern every time: 1) FIND the element by id  2) READ or CHANGE it
// ============================================================

// ---------- 9a: show / hide ----------
// https://www.w3schools.com/howto/howto_js_toggle_hide_show.asp
function toggleSpecial() {
	var s = document.getElementById("special");
	if (s.style.display == "none") {
		s.style.display = "block";       // show
	} else {
		s.style.display = "none";        // hide
	}
}

// ---------- 9b: add a tip, click to remove, keep count ----------
// createElement: https://www.w3schools.com/jsref/met_document_createelement.asp
function addTip() {
	var input = document.getElementById("tipInput");     // FIND
	var error = document.getElementById("tipError");

	if (input.value.trim() == "") {                       // READ + check
		error.innerHTML = "Type a tip first";
		return;                                           // stop here
	}
	error.innerHTML = "";

	var li = document.createElement("li");                // CREATE
	li.appendChild(document.createTextNode(input.value));
	li.onclick = function() {                             // click = remove itself
		this.parentNode.removeChild(this);                // "this" = the clicked li
		updateTipCount();
	};
	document.getElementById("tipList").appendChild(li);   // ATTACH

	input.value = "";                                     // empty the box
	updateTipCount();
}

// count = how many <li> are inside the list
function updateTipCount() {
	var count = document.getElementById("tipList").getElementsByTagName("li").length;
	document.getElementById("tipCount").innerHTML = count;
}

// ---------- 9c: moving cup with bounce ----------
// setInterval = repeat every X ms, clearInterval = stop
// https://www.w3schools.com/jsref/met_win_setinterval.asp
var cupTimer = null;     // remembers the running timer so Stop can find it
var cupPos = 0;          // current left position in px
var cupDir = 1;          // 1 = moving right, -1 = moving left

function startCup() {
	if (cupTimer != null) return;        // already moving: don't add a 2nd timer (double speed)
	cupTimer = setInterval(function() {
		cupPos = cupPos + 5 * cupDir;    // 5px per step
		if (cupPos >= 400 || cupPos <= 0) {
			cupDir = cupDir * -1;        // hit an edge: turn around
		}
		document.getElementById("cup").style.left = cupPos + "px";   // don't forget "px"
	}, 30);                              // every 30 milliseconds
}

function stopCup() {
	clearInterval(cupTimer);
	cupTimer = null;                     // so Start works again
}
