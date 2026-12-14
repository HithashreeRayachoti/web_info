// ============================================================
// ISTE 240 - DOM MANIPULATION (Week 6)
// Link in <head>:  <script src="script.js"></script>
// If your script touches elements as soon as it loads, put it at
// the bottom of <body> or wrap the code in window.onload = function() { ... };
// ============================================================


// ---------- GETTING ELEMENTS ----------
var el    = document.getElementById("myId");              // one element
var paras = document.getElementsByTagName("p");           // list (use [i])
var boxes = document.getElementsByClassName("box");       // list
var first = document.querySelector("#myId .item");        // first CSS match
var all   = document.querySelectorAll("ul li");           // all CSS matches
var inForm = document.getElementById("regForm").getElementsByTagName("input"); // inside one element


// ---------- READING / CHANGING CONTENT ----------
function changeText() {
	document.getElementById("text").innerHTML = "New <b>HTML</b> content";
	document.getElementById("text").textContent = "Plain text only";
}

function readInput() {
	var value = document.getElementById("fname").value;           // text input
	var num   = parseInt(document.getElementById("age").value);   // number (strings by default!)
	var dec   = parseFloat(document.getElementById("price").value);
	var picked = document.getElementById("mySelect").value;       // select dropdown
	var checked = document.getElementById("dog").checked;         // checkbox -> true/false
	alert(value + " " + num + " " + picked + " " + checked);
}


// ---------- CHANGING STYLE ----------
// CSS "background-color" becomes JS "backgroundColor" (camelCase)
function jsStyle() {
	var p = document.getElementById("text");
	p.style.color = "blue";
	p.style.fontSize = "24px";
	p.style.backgroundColor = "yellow";
	p.style.border = "2px solid red";
	p.style.display = "none";      // hide
	p.style.display = "block";     // show
}

// change color to whatever is picked in a dropdown (Exercise 5c)
function colorchanger() {
	var selectedColor = document.getElementById("mySelect").value;
	document.getElementById("colorDiv").style.backgroundColor = selectedColor;
}


// ---------- CLASSES (best way to swap a bunch of CSS at once) ----------
function classStuff() {
	var box = document.getElementById("box");
	box.className = "highlight";             // replace all classes
	box.classList.add("active");
	box.classList.remove("active");
	box.classList.toggle("dark");            // on/off
	if (box.classList.contains("dark")) { /* ... */ }
}


// ---------- ATTRIBUTES ----------
function attrStuff() {
	var img = document.getElementById("pic");
	img.src = "assets/img/other.png";
	img.setAttribute("alt", "a picture");
	var link = img.getAttribute("src");
	img.removeAttribute("title");
}


// ---------- CREATING & ADDING ELEMENTS ----------
// add a new <li> with whatever is typed in the text box
function addItem() {
	var text = document.getElementById("itemInput").value;
	if (text == "") {
		alert("Type something first");
		return;
	}
	var li = document.createElement("li");
	var txt = document.createTextNode(text);
	li.appendChild(txt);
	document.getElementById("myList").appendChild(li);
	document.getElementById("itemInput").value = "";   // clear the box
}

// create an element with a class, id, and style
function addBox() {
	var div = document.createElement("div");
	div.className = "box";
	div.id = "box" + document.getElementsByClassName("box").length;
	div.style.backgroundColor = "lightblue";
	div.innerHTML = "I am new";
	document.body.appendChild(div);
}

// put the answer in a span using a text node (Exercise 5e)
function multiply() {
	var num1 = parseInt(document.getElementById("firstoperand").value);
	var num2 = parseInt(document.getElementById("secondoperand").value);
	var result = document.getElementById("result");
	result.innerHTML = "";                                 // clear the old answer first
	result.appendChild(document.createTextNode(num1 * num2));
}

// insert at the TOP of a list instead of the bottom
function addToTop() {
	var list = document.getElementById("myList");
	var li = document.createElement("li");
	li.appendChild(document.createTextNode("I'm first"));
	list.insertBefore(li, list.firstChild);
}

// add an image
function addImage() {
	var img = document.createElement("img");
	img.src = "assets/img/hotpizza.png";
	img.alt = "pizza";
	img.width = 100;
	document.getElementById("gallery").appendChild(img);
}

// build a table row
function addRow(name, age) {
	var tr = document.createElement("tr");
	var td1 = document.createElement("td");
	td1.appendChild(document.createTextNode(name));
	var td2 = document.createElement("td");
	td2.appendChild(document.createTextNode(age));
	tr.appendChild(td1);
	tr.appendChild(td2);
	document.getElementById("myTable").appendChild(tr);
}


// ---------- REMOVING ----------
function removeLast() {
	var list = document.getElementById("myList");
	if (list.lastElementChild) {
		list.removeChild(list.lastElementChild);
	}
}

function removeById(id) {
	var el = document.getElementById(id);
	el.parentNode.removeChild(el);      // works everywhere
	// el.remove();                     // shorter, also fine
}

function clearList() {
	document.getElementById("myList").innerHTML = "";
}

// click an item to delete it (add when you create the li)
function addDeletableItem() {
	var li = document.createElement("li");
	li.appendChild(document.createTextNode(document.getElementById("itemInput").value));
	li.onclick = function() {
		this.parentNode.removeChild(this);
	};
	document.getElementById("myList").appendChild(li);
}


// ---------- LOOPING OVER ELEMENTS ----------
// count inputs and how many are text (Exercise 5b)
function howmany() {
	var allInputs = document.getElementById("regForm").getElementsByTagName("input");
	var textCount = 0;
	for (var i = 0; i < allInputs.length; i++) {
		if (allInputs[i].type == "text") {
			textCount++;
		}
	}
	alert("Total inputs: " + allInputs.length + "\nText inputs: " + textCount);
}

// make every paragraph red
function allRed() {
	var ps = document.getElementsByTagName("p");
	for (var i = 0; i < ps.length; i++) {
		ps[i].style.color = "red";
	}
}

// count options in a select (Exercise 4c)
function getOptions() {
	var allOptions = document.getElementById("mySelect").getElementsByTagName("option");
	alert("There are " + allOptions.length + " options");
}

// build a select's options from an array
function fillSelect() {
	var colors = ["Red", "Green", "Blue"];
	var sel = document.getElementById("mySelect");
	for (var i = 0; i < colors.length; i++) {
		var opt = document.createElement("option");
		opt.value = colors[i];
		opt.appendChild(document.createTextNode(colors[i]));
		sel.appendChild(opt);
	}
}


// ---------- WALKING THE TREE ----------
function treeStuff() {
	var el = document.getElementById("myList");
	el.parentNode;
	el.children;              // element children only
	el.childNodes;            // includes text/whitespace nodes
	el.firstElementChild;
	el.lastElementChild;
	el.nextElementSibling;
	el.previousElementSibling;
}


// ---------- EVENTS ----------
// inline (how class does it):  <button onclick="addItem()">Add</button>
// in JS instead:
window.onload = function() {
	var btn = document.getElementById("addBtn");
	if (btn) {
		btn.onclick = addItem;                              // no ()!
		btn.addEventListener("click", function() { /* ... */ });
	}
	// press Enter in a text box
	var input = document.getElementById("itemInput");
	if (input) {
		input.onkeyup = function(e) {
			if (e.key == "Enter") { addItem(); }
		};
	}
};

// common events: onclick, ondblclick, onmouseover, onmouseout, onchange (select),
// onkeyup, onfocus, onblur, onsubmit, onload, oninput
