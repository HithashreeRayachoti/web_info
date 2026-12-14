// ============================================================
// ISTE 240 - DHTML (Week 7)  = JavaScript changing CSS live
// For moving things, the element needs position: relative or absolute
// and a starting left/top in its style attribute, e.g.
//   <p id="mover" style="position: relative; left: 0px;">I Move</p>
// ============================================================


// ---------- MOVE 10px EACH CLICK (Exercise 5a) ----------
function moveText() {
	var myText = document.getElementById("mover");
	myText.style.left = (parseInt(myText.style.left) + 10) + "px";
}

// move in any direction
function moveBy(id, dx, dy) {
	var el = document.getElementById(id);
	var left = parseInt(el.style.left) || 0;   // || 0 covers an empty value
	var top  = parseInt(el.style.top)  || 0;
	el.style.left = (left + dx) + "px";
	el.style.top  = (top + dy) + "px";
}
// <button onclick="moveBy('box', 0, -10)">Up</button>


// ---------- ANIMATE WITH setInterval (start / stop) ----------
var timer = null;
var pos = 0;
var direction = 1;     // 1 = right, -1 = left

function startMove() {
	if (timer != null) return;           // don't start twice
	timer = setInterval(step, 20);       // run step() every 20ms
}

function step() {
	var box = document.getElementById("box");
	pos = pos + 5 * direction;
	if (pos >= 400 || pos <= 0) {        // bounce at the edges
		direction = direction * -1;
	}
	box.style.left = pos + "px";
}

function stopMove() {
	clearInterval(timer);
	timer = null;
}


// ---------- MOVE ONCE TO A SPOT THEN STOP ----------
function slideTo(id, target) {
	var el = document.getElementById(id);
	var x = parseInt(el.style.left) || 0;
	var t = setInterval(function() {
		if (x >= target) {
			clearInterval(t);
		} else {
			x = x + 5;
			el.style.left = x + "px";
		}
	}, 20);
}


// ---------- DELAY: setTimeout (runs once) ----------
function showLater() {
	setTimeout(function() {
		document.getElementById("msg").innerHTML = "3 seconds later!";
	}, 3000);
}


// ---------- SHOW / HIDE TOGGLE ----------
function toggle(id) {
	var el = document.getElementById(id);
	if (el.style.display == "none") {
		el.style.display = "block";
	} else {
		el.style.display = "none";
	}
}

// toggle with visibility (keeps its space)
function toggleVisibility(id) {
	var el = document.getElementById(id);
	el.style.visibility = (el.style.visibility == "hidden") ? "visible" : "hidden";
}

// toggle a CSS class (lets a CSS transition animate it)
function toggleClass(id, cls) {
	document.getElementById(id).classList.toggle(cls);
}


// ---------- MOUSEOVER / MOUSEOUT (Exercise 4d / 5d) ----------
// <p id="rb" onmouseover="turnRed()" onmouseout="turnBlack()">...</p>
function turnRed()   { document.getElementById("rb").style.color = "red"; }
function turnBlack() { document.getElementById("rb").style.color = "black"; }

// reusable: pass the element in with "this"
// <p onmouseover="hl(this, 'yellow')" onmouseout="hl(this, '')">...</p>
function hl(el, color) {
	el.style.backgroundColor = color;
}


// ---------- GROW / SHRINK ----------
function grow(id) {
	var el = document.getElementById(id);
	var w = el.offsetWidth;        // current width in px (read-only)
	el.style.width = (w + 20) + "px";
}

var size = 16;
function biggerText() {
	size = size + 2;
	document.getElementById("text").style.fontSize = size + "px";
}


// ---------- FADE OUT / IN with opacity ----------
function fadeOut(id) {
	var el = document.getElementById(id);
	var op = 1;
	var t = setInterval(function() {
		if (op <= 0) {
			clearInterval(t);
			el.style.display = "none";
		}
		el.style.opacity = op;
		op = op - 0.05;
	}, 30);
}

function fadeIn(id) {
	var el = document.getElementById(id);
	var op = 0;
	el.style.opacity = 0;
	el.style.display = "block";
	var t = setInterval(function() {
		if (op >= 1) clearInterval(t);
		el.style.opacity = op;
		op = op + 0.05;
	}, 30);
}


// ---------- RANDOM COLOR / POSITION ----------
function randomColor() {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	return "rgb(" + r + "," + g + "," + b + ")";
}
function changeToRandom(id) {
	document.getElementById(id).style.backgroundColor = randomColor();
}
function jumpRandom(id) {
	var el = document.getElementById(id);
	el.style.left = Math.floor(Math.random() * 400) + "px";
	el.style.top  = Math.floor(Math.random() * 200) + "px";
}


// ---------- FOLLOW THE MOUSE ----------
// element needs position: absolute
function followMouse(id) {
	document.onmousemove = function(e) {
		var el = document.getElementById(id);
		el.style.left = (e.pageX + 10) + "px";
		el.style.top  = (e.pageY + 10) + "px";
	};
}


// ---------- ARROW KEYS MOVE A BOX ----------
document.onkeydown = function(e) {
	var el = document.getElementById("box");
	if (!el) return;
	if (e.key == "ArrowRight") moveBy("box", 10, 0);
	if (e.key == "ArrowLeft")  moveBy("box", -10, 0);
	if (e.key == "ArrowUp")    moveBy("box", 0, -10);
	if (e.key == "ArrowDown")  moveBy("box", 0, 10);
};


// ---------- IMAGE SWAP ON HOVER ----------
// <img id="pic" src="a.png" onmouseover="swap('b.png')" onmouseout="swap('a.png')">
function swap(src) {
	document.getElementById("pic").src = src;
}


// ---------- SIMPLE SLIDESHOW ----------
var pics = ["img1.jpg", "img2.jpg", "img3.jpg"];
var current = 0;
function nextPic() {
	current = (current + 1) % pics.length;
	document.getElementById("slide").src = pics[current];
}
function prevPic() {
	current = (current - 1 + pics.length) % pics.length;
	document.getElementById("slide").src = pics[current];
}
// auto-play:  setInterval(nextPic, 2000);


// ---------- LIVE CLOCK ----------
function startClock() {
	setInterval(function() {
		document.getElementById("clock").innerHTML = new Date().toLocaleTimeString();
	}, 1000);
}
