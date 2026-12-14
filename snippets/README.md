# ISTE 240 Final: CSS + JS Snippets

Every code block below has a **copy button** on GitHub (top-right corner of the block).
Full versions of everything are in this folder:

| File | Covers |
|---|---|
| [animations.css](animations.css) | transitions, @keyframes (fade, slide, pulse, bounce, shake, spin, move, typewriter) |
| [responsive.css](responsive.css) | media queries, flex/grid that stacks, hide on mobile |
| [positioning.css](positioning.css) | relative/absolute/fixed/sticky, badges, overlays, centering |
| [dom.js](dom.js) | get/change/create/remove elements, loops, events |
| [dhtml.js](dhtml.js) | move with style.left, setInterval start/stop, show/hide, fade |
| [validation.js](validation.js) | onsubmit return false, pink fields, radio/checkbox/select checks, regex |

---

## Page skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Final</title>
	<link rel="stylesheet" href="style.css">
	<script src="script.js"></script>
</head>
<body>

</body>
</html>
```

---

## CSS

### Transition on hover
```css
.box {
	background-color: #4f6d0b;
	transition: background-color 1s ease, transform 0.3s ease;
}
.box:hover {
	background-color: #7d2a8c;
	transform: scale(1.1);
}
```

### Keyframe animation
```css
@keyframes slideInLeft {
	from { transform: translateX(-100%); opacity: 0; }
	to   { transform: translateX(0);     opacity: 1; }
}
.slide-in-left {
	animation: slideInLeft 1s ease-out;
}

@keyframes pulse {
	0%   { transform: scale(1); }
	50%  { transform: scale(1.1); }
	100% { transform: scale(1); }
}
.pulse {
	animation: pulse 1.5s ease-in-out infinite;
}
```

### Move a box with keyframes
```css
@keyframes moveAcross {
	0%   { left: 0px; }
	50%  { left: 300px; }
	100% { left: 0px; }
}
.move-across {
	position: relative;
	animation: moveAcross 3s ease-in-out infinite;
}
```

### Animation long-hand
```css
animation-name: pulse;
animation-duration: 2s;
animation-timing-function: ease-in-out;   /* linear | ease | ease-in | ease-out */
animation-delay: 1s;
animation-iteration-count: infinite;      /* or a number */
animation-direction: alternate;           /* normal | reverse | alternate */
animation-fill-mode: forwards;            /* keep the last frame */
```

### Media queries
```css
@media screen and (max-width: 768px) {
	#groupings { flex-direction: column; }
}
@media screen and (max-width: 500px) {
	#sidebar { display: none; }
	h1 { font-size: 1.5em; }
}
```

### Parent relative, child absolute
```css
.card {
	position: relative;
}
.card .badge {
	position: absolute;
	top: 10px;
	right: 10px;
}
```

### Fixed header
```css
.fixed-header {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	z-index: 100;
}
body { padding-top: 60px; }
```

### Center anything
```css
.parent {
	display: flex;
	justify-content: center;
	align-items: center;
}
```

---

## JavaScript

### Read input, change style, write answer
```js
function doIt() {
	var name = document.getElementById("fname").value;
	var num = parseInt(document.getElementById("num").value);
	var el = document.getElementById("output");
	el.innerHTML = name + " " + (num * 2);
	el.style.color = "blue";
	el.style.backgroundColor = "yellow";
}
```

### Create and add an element
```js
function addItem() {
	var text = document.getElementById("itemInput").value;
	if (text == "") return;
	var li = document.createElement("li");
	li.appendChild(document.createTextNode(text));
	li.onclick = function() { this.parentNode.removeChild(this); };
	document.getElementById("myList").appendChild(li);
	document.getElementById("itemInput").value = "";
}
```

### Loop over elements
```js
var inputs = document.getElementById("regForm").getElementsByTagName("input");
for (var i = 0; i < inputs.length; i++) {
	if (inputs[i].type == "text") { /* ... */ }
}
```

### DHTML: move 10px per click
```html
<p id="mover" style="position: relative; left: 0px;">I Move</p>
<button onclick="moveText()">Move</button>
```
```js
function moveText() {
	var el = document.getElementById("mover");
	el.style.left = (parseInt(el.style.left) + 10) + "px";
}
```

### DHTML: start / stop animation
```js
var timer = null;
var pos = 0;
var direction = 1;
function startMove() {
	if (timer != null) return;
	timer = setInterval(function() {
		var box = document.getElementById("box");
		pos = pos + 5 * direction;
		if (pos >= 400 || pos <= 0) direction = direction * -1;
		box.style.left = pos + "px";
	}, 20);
}
function stopMove() {
	clearInterval(timer);
	timer = null;
}
```

### Show / hide
```js
function toggle(id) {
	var el = document.getElementById(id);
	el.style.display = (el.style.display == "none") ? "block" : "none";
}
```

### Form validation
```html
<form name="OrderForm" action="orderprocess.php" method="post" onsubmit="return validateForm();">
	Name: <input type="text" name="customerName"> <span class="error" id="nameError"></span>
```
```js
function validateForm() {
	var form = document.forms["OrderForm"];
	var valid = true;

	var name = form["customerName"];
	name.style.backgroundColor = "";
	document.getElementById("nameError").innerHTML = "";
	if (name.value.trim() == "") {
		name.style.backgroundColor = "pink";
		document.getElementById("nameError").innerHTML = "Name is required";
		valid = false;
	}

	var id = form["customerID"].value;
	if (id == "" || isNaN(id)) { valid = false; }

	var email = form["email"].value;
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { valid = false; }

	if (form["pizzaSize"].value == "") { valid = false; }   // no radio picked
	if (!form["agree"].checked) { valid = false; }           // checkbox
	if (form["state"].value == "") { valid = false; }        // select

	return valid;
}
```

### Regex quick list
```js
/^[A-Za-z ]+$/                 // letters and spaces
/^\d+$/                        // digits only
/^\d{5}$/                      // zip
/^\d{3}-\d{3}-\d{4}$/          // phone 585-555-1234
/^[^\s@]+@[^\s@]+\.[^\s@]+$/   // email
// usage: if (!/^\d{5}$/.test(value)) { ... }
```

---

## Outside references
- MDN CSS animations: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations
- MDN media queries: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries
- MDN position: https://developer.mozilla.org/en-US/docs/Web/CSS/position
- W3Schools JS HTML DOM: https://www.w3schools.com/js/js_htmldom.asp
- W3Schools JS form validation: https://www.w3schools.com/js/js_validation.asp
- Animate.css (copy the @keyframes from the source file): https://github.com/animate-css/animate.css
- Hover.css (hover effects, copy single classes): https://github.com/IanLunn/Hover
- 30 seconds of code (CSS section): https://www.30secondsofcode.org/css/p/1
