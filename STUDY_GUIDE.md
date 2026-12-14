# ISTE 240 Final: Study Guide

Every section follows the same pattern: **the idea → your own code that already does it → what the exam will ask → the traps → links to open during the exam.**
Copy-paste versions are in [`snippets/`](snippets/README.md). Your exercises are in [`class-exercises/`](class-exercises/).

**Contents**
1. [CSS Positioning](#1-css-positioning)
2. [CSS Transitions & Animations](#2-css-transitions--animations)
3. [Responsive / Media Queries](#3-responsive--media-queries)
4. [JavaScript DOM Manipulation](#4-javascript-dom-manipulation)
5. [DHTML](#5-dhtml)
6. [Forms & Validation](#6-forms--validation)
7. [PHP: echo to the page](#7-php-echo-to-the-page)
8. [Adminer: create & import a database](#8-adminer-create--import-a-database)
9. [mysqli: prepared statements, getting data in and out](#9-mysqli-prepared-statements-getting-data-in-and-out)
10. [Exam-day checklist](#10-exam-day-checklist) (includes deploying to web01)
11. [All links in one place](#11-all-links-in-one-place)

---

## 1. CSS Positioning

### The idea
| Value | Where it goes | Does it keep its space? |
|---|---|---|
| `static` | normal flow (default). `top/left` do nothing | yes |
| `relative` | shifted from where it *would* be | **yes**, the gap stays |
| `absolute` | placed inside the nearest **positioned** ancestor | no, it's pulled out of the flow |
| `fixed` | placed relative to the **browser window**, ignores scrolling | no |
| `sticky` | normal until you scroll to it, then sticks | yes |

The one rule to remember: **an `absolute` child looks up the tree for the first parent that isn't `static`.** If none exists, it positions against the whole page. That's why the parent gets `position: relative`. It gives the child something to anchor to.

### Your code already does it: `ex02-css-positioning-animation/assets/exercise2.css`
```css
.grouping { position: relative; ... }   /* the anchor */
.asterisk { position: absolute; top: 5px;  left: 20px; }
.name     { position: absolute; top: 62px; left: 70px; }
```
The `*` and the name are stacked on top of the green box because both are absolute inside a relative parent.

### Exam-style asks → answer
- "Put a badge in the top-right corner of the card": card `position: relative`; badge `position: absolute; top: 10px; right: 10px;`
- "Header stays at the top when scrolling": `position: fixed; top: 0; left: 0; width: 100%; z-index: 100;` **plus** `padding-top` on `body` so content isn't hidden under it.
- "Move the heading 20px right without affecting anything else": `position: relative; left: 20px;`
- "Button always in the bottom-right corner": `position: fixed; bottom: 20px; right: 20px;`

### Traps
- `z-index` does nothing on `static` elements.
- `fixed` elements have no width by default once they leave the flow. Add `width: 100%`.
- `left: 20px` on `relative` moves it **right** (it pushes from the left side).

### Links
- MDN `position` (has live examples of every value): https://developer.mozilla.org/en-US/docs/Web/CSS/position
- W3Schools positioning: https://www.w3schools.com/css/css_positioning.asp
- W3Schools z-index: https://www.w3schools.com/css/css_z-index.asp

---

## 2. CSS Transitions & Animations

### The idea
- A **transition** animates *between two states*, usually normal → `:hover`. It needs a trigger.
- A **keyframe animation** runs *by itself* (on load, forever, a set number of times). No trigger needed.

### Transition: your code (`exercise2.css`)
```css
.grouping {
	background-color: #4f6d0b;
	transition: background-color 1s ease;   /* on the NORMAL state */
}
.grouping:hover {
	background-color: #7d2a8c;              /* the target */
}
```
Syntax: `transition: property duration timing-function delay;`
Several at once: `transition: transform 0.5s ease, background-color 0.5s ease;`

### Keyframe animation: two steps
```css
/* 1. define it */
@keyframes slideInLeft {
	from { transform: translateX(-100%); opacity: 0; }
	to   { transform: translateX(0);     opacity: 1; }
}
/* 2. attach it */
h1 { animation: slideInLeft 1s ease-out; }
```
Shorthand order: `animation: name duration timing-function delay iteration-count direction fill-mode;`

| Property | Common values |
|---|---|
| `animation-iteration-count` | `1`, `3`, `infinite` |
| `animation-direction` | `normal`, `reverse`, `alternate` (back and forth) |
| `animation-fill-mode` | `forwards` = stay on the last frame instead of snapping back |
| `animation-timing-function` | `linear` (constant, good for spinning), `ease`, `ease-in`, `ease-out`, `ease-in-out` |
| `animation-play-state` | `paused` (e.g. on `:hover`) |

### `transform` cheat-list (what you animate most)
`translateX(50px)` move · `translateY(-10px)` up · `scale(1.1)` grow · `rotate(360deg)` spin · combine: `transform: translateY(-5px) scale(1.05);`

### Exam-style asks → answer
- "Card grows on hover over 0.5s": `transition: transform 0.5s;` + `:hover { transform: scale(1.05); }`
- "Button pulses forever": `@keyframes pulse { 0%{scale(1)} 50%{scale(1.1)} 100%{scale(1)} }` + `animation: pulse 1.5s infinite;`
- "Loader spins": `@keyframes spin { to { transform: rotate(360deg); } }` + `animation: spin 1s linear infinite;`
- "Box moves across the page": keyframes changing `left`. The element **must** have `position: relative` or `left` does nothing.
- "Child animates when you hover the parent": `.card:hover .badge { animation: shake 0.5s; }`

### Traps
- The transition goes on the **normal** selector, not `:hover`. Otherwise it only animates one way.
- You can't transition `display: none` → `block`. Use `opacity` or `visibility` instead.
- Keyframe percentages need units: `left: 300px`, not `left: 300`.
- Two `transform`s in one rule overwrite each other. Put both functions in one `transform`.

### Links
- MDN Using CSS animations: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations
- MDN Using CSS transitions: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions
- W3Schools animations (tables of every property): https://www.w3schools.com/css/css3_animations.asp
- W3Schools transitions: https://www.w3schools.com/css/css3_transitions.asp
- Animate.css source (copy any `@keyframes`): https://github.com/animate-css/animate.css
- Hover.css (copy single hover effects): https://github.com/IanLunn/Hover

---

## 3. Responsive / Media Queries

### The idea
A media query is an `if` for CSS: "if the screen is this size, also apply these rules." Rules inside it **override** the earlier ones because they come later in the file.

### Your code (`exercise2.css`)
```css
@media screen and (max-width: 600px) {
	#groupings { flex-direction: column; }   /* stack the boxes */
}
@media screen and (max-width: 500px) {
	#sidebar { display: none; }              /* hide the sidebar */
}
```

### Two ways to write them
- **Desktop-first** (what your class uses): normal CSS = desktop, then `max-width` queries shrink things.
- **Mobile-first**: normal CSS = phone, then `min-width` queries add things for bigger screens.

`max-width: 768px` means "768px **or smaller**." `min-width: 768px` means "768px **or bigger**."

### Layout tools you'll pair it with
```css
#cards { display: flex; gap: 20px; }      /* side by side */
.card  { flex: 1; }                       /* equal widths */
@media screen and (max-width: 768px) {
	#cards { flex-direction: column; }    /* stacked */
}
```
Grid alternative: `grid-template-columns: repeat(3, 1fr);` → in the query `repeat(1, 1fr)` or just `1fr`.

### Must-have in the HTML
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```
Without it, phones pretend to be ~980px wide and your queries never fire.

### Test it during the exam
Chrome DevTools: **F12 → Ctrl+Shift+M** (device toolbar), then drag the width. Or just shrink the window.

### Traps
- Put media queries at the **bottom** of the CSS file. If they come before the normal rule, the normal rule wins.
- `screen and (max-width: 600px)` needs the spaces and the parentheses.
- If you have two queries, the more specific screen size should come **after** the larger one (768 then 500).

### Links
- MDN Using media queries: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries
- W3Schools media query examples: https://www.w3schools.com/css/css3_mediaqueries_ex.asp
- CSS-Tricks flexbox guide (picture of every property): https://css-tricks.com/snippets/css/a-guide-to-flexbox/
- CSS-Tricks grid guide: https://css-tricks.com/snippets/css/complete-guide-grid/

---

## 4. JavaScript DOM Manipulation

### The idea
The page is a tree of objects (the **DOM**). JavaScript does three things to it: **find** an element, **read/change** it, **create/remove** elements.

### Find
```js
document.getElementById("result")          // one element (most used in class)
document.getElementsByTagName("input")     // a list → use [i] and .length
document.getElementsByClassName("box")     // a list
document.querySelector("#cards .card")     // first CSS match
document.querySelectorAll("li")            // all CSS matches
myForm.getElementsByTagName("input")       // search inside ONE element (Ex 5b)
```

### Read / change: your code (`EX04.js`)
```js
var firstName = document.getElementById("fname").value;    // read a text box
myPara.style.color = "blue";                               // change CSS
myPara.style.fontSize = "24px";                            // font-size → fontSize
document.getElementById("result").innerHTML = num1 * num2; // write into the page
```
- `.value` is for **inputs/selects/textareas**. `.innerHTML` is for **everything else** (p, span, div).
- CSS names become camelCase in JS: `background-color` → `backgroundColor`.
- `.value` is always a **string**: `"2" + "3"` = `"23"`. Use `parseInt()` / `parseFloat()` first (you did this in 4e).

### Create & add: your code (`EX05.js`, 5e)
```js
var answer = document.createTextNode(num1 * num2);
document.getElementById("result").appendChild(answer);
```
Full pattern for adding a list item:
```js
var li = document.createElement("li");           // 1. make the tag
li.appendChild(document.createTextNode(text));   // 2. put text in it
document.getElementById("myList").appendChild(li); // 3. attach to the page
```
Bug in your 5e: each click **adds another** text node, so the answers pile up. Clear first with `result.innerHTML = "";`.

### Remove
```js
el.parentNode.removeChild(el);     // classic
el.remove();                       // modern, also fine
list.innerHTML = "";               // clear everything inside
```

### Loop: your code (`EX05.js`, 5b)
```js
var allInputs = myForm.getElementsByTagName("input");
for (var i = 0; i < allInputs.length; i++) {
	if (allInputs[i].type == "text") { textCount++; }
}
```

### Events
- Inline (class style): `<button onclick="addItem()">`, `<select onchange="changeTheme()">`, `<p onmouseover="..." onmouseout="...">`
- In JS: `btn.onclick = addItem;` (**no** parentheses: you're handing over the function, not calling it)
- Inside a handler, `this` is the element that was clicked: `li.onclick = function() { this.parentNode.removeChild(this); };`

### Traps
- **Script runs before the HTML exists.** Your `<script>` is in `<head>`. That's fine when code only runs inside functions called by clicks. But if code runs right away (e.g. `document.getElementById("x").onclick = ...`), wrap it in `window.onload = function() { ... };` or move the script to the end of `<body>`.
- `getElementsByTagName` returns a **list**. `list.style.color` fails, `list[0].style.color` works.
- An ID typo returns `null`. The console error is *"Cannot read properties of null."* Check the ID first.
- Always keep the console open: **F12 → Console**. It tells you the exact line.

### Links
- W3Schools HTML DOM tutorial (every method with a Try-it): https://www.w3schools.com/js/js_htmldom.asp
- W3Schools DOM elements (create/remove): https://www.w3schools.com/js/js_htmldom_nodes.asp
- MDN `createElement`: https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
- MDN `appendChild`: https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild
- javascript.info DOM chapters: https://javascript.info/document

---

## 5. DHTML

### The idea
DHTML = **D**ynamic HTML = JavaScript changing CSS *while the page is open* (moving, showing/hiding, recoloring). It's sections 1 + 4 together.

### Move on click: your code (`EX05.js`, 5a)
```html
<p id="mover" style="position: relative; left: 0px;">I Move</p>
```
```js
myText.style.left = (parseInt(myText.style.left) + 10) + "px";
```
Read it inside-out: `style.left` is `"0px"` (a string) → `parseInt` → `0` → `+10` → `10` → `+ "px"` → `"10px"`.
Why `left: 0px` is written **inline** in the HTML: `el.style.left` only reads inline styles. If the start value is only in the CSS file, `style.left` is `""` and `parseInt("")` is `NaN`. Safe version: `parseInt(el.style.left) || 0`.

### Animate over time: `setInterval`
```js
var timer = null;
function startMove() {
	if (timer != null) return;        // stops "double speed" when Start is clicked twice
	timer = setInterval(function() {
		pos = pos + 5 * direction;
		if (pos >= 400 || pos <= 0) direction = direction * -1;   // bounce
		document.getElementById("box").style.left = pos + "px";
	}, 20);                           // every 20 milliseconds
}
function stopMove() {
	clearInterval(timer);
	timer = null;
}
```
- `setInterval(fn, ms)`: repeats forever until `clearInterval`.
- `setTimeout(fn, ms)`: runs **once** after a delay.

### Mouse events: your code (`EX04.js`, 4d / `EX05.js`, 5d)
```html
<p id="rb" onmouseover="turnRed()" onmouseout="turnBlack()">
```
```js
function turnRed()   { document.getElementById("rb").style.color = "red"; }
function turnBlack() { document.getElementById("rb").style.color = "black"; }
```
5d reads the color from the 5c dropdown (`document.getElementById("mySelect").value`). Expect that kind of "combine two parts" task.

### Show / hide
```js
if (el.style.display == "none") { el.style.display = "block"; }
else                            { el.style.display = "none"; }
```
`display: none` = gone, no space. `visibility: hidden` = invisible but keeps its space.

### Random color
```js
var r = Math.floor(Math.random() * 256);   // 0-255
el.style.color = "rgb(" + r + "," + g + "," + b + ")";
```

### Traps
- Forgetting `+ "px"`: `el.style.left = 50` silently does nothing.
- Forgetting `position: relative/absolute`: `left`/`top` are ignored.
- Clicking Start twice without the `timer != null` check stacks two intervals and the box speeds up.

### Links
- W3Schools JS animation (moving box with setInterval): https://www.w3schools.com/js/js_htmldom_animate.asp
- W3Schools JS timing (setInterval/setTimeout): https://www.w3schools.com/js/js_timing.asp
- W3Schools changing CSS from JS: https://www.w3schools.com/js/js_htmldom_css.asp
- W3Schools DOM events list: https://www.w3schools.com/jsref/dom_obj_event.asp

---

## 6. Forms & Validation

### The idea
The form calls your function **before** it sends. `return false` = stop, `return true` (or nothing) = send to `action`.

### Your code: `php-forms-pizza/orderform.php` + `assets/script/pizza.js`
```html
<form name="OrderForm" action="orderprocess.php" onsubmit="return validateForm();" method="post">
```
```js
function validateForm() {
	var x = document.forms["OrderForm"]["customerName"].value;
	if (x == null || x == "") {
		document.forms["OrderForm"]["customerName"].style.backgroundColor = 'pink';
		return false;
	}
}
```
- `document.forms["FormName"]["fieldName"]` uses the **`name`** attributes, not `id`.
- The `return` in `onsubmit="return validateForm();"` is required. Without it, the form submits anyway.

### Reading each input type
| Input | How to read | Valid when |
|---|---|---|
| text / textarea | `.value` | `.value.trim() != ""` |
| number in text box | `parseInt(.value)` | `!isNaN(x) && x >= 18 && x <= 99` |
| radio group | loop `form["year"]`, check `.checked` (or `form["year"].value`) | one is checked / value `!= ""` |
| checkbox | `.checked` | `true` |
| select | `.value` | `!= ""` (first option has `value=""`) |

### Pattern for "check everything, show every error"
1. `var valid = true;`
2. Clear old pink backgrounds and old messages (otherwise fixing a field doesn't remove its error).
3. One `if` per rule. On failure: turn the field pink, write a message into its `<span>`, set `valid = false`. **Don't `return` yet.**
4. At the end: `return valid;`

### Regex quick reference (`/pattern/.test(value)` → true/false)
```
/^[A-Za-z ]+$/                 letters + spaces
/^\d+$/                        digits only
/^\d{5}$/                      5-digit zip
/^\d{3}-\d{3}-\d{4}$/          585-555-1234
/^[^\s@]+@[^\s@]+\.[^\s@]+$/   email
```
`^` = start, `$` = end, `+` = one or more, `\d` = digit, `{5}` = exactly 5.

### HTML5 validation (no JS)
`required`, `type="email"`, `type="number" min="18" max="99"`, `pattern="[0-9]{5}"`. Add `novalidate` to the `<form>` if the exam wants **your JS** to do the checking. Otherwise the browser's popups run first.

### Server side too (PHP, Week 8/9): your `orderprocess.php`
```php
if (empty($custId)) {
	header("Location: orderform.php?name=" . $custName);   // send them back
	exit;
}
```
…and `orderform.php` refills the name with `$_GET['name']` and turns the ID field pink. JS validation can be skipped by the user. PHP validation can't.

### Links
- W3Schools JS form validation: https://www.w3schools.com/js/js_validation.asp
- MDN client-side form validation: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation
- regex101 (paste a regex, test it live): https://regex101.com/
- W3Schools PHP form validation: https://www.w3schools.com/php/php_form_validation.asp

---

## 7. PHP: echo to the page

### The idea
PHP runs **on the server before the page is sent**. Whatever you `echo` becomes HTML. The browser never sees PHP code. So:
- You must open it through the server (`https://...rit.edu/~you/...` or `localhost`). Double-clicking a `.php` file shows raw code.
- View Source in the browser shows the *output*, which is great for debugging.

### Echo: three ways
```php
<?php echo "<h2>Hello</h2>"; ?>
<h2><?php echo $pageTitle; ?></h2>             <!-- drop into HTML -->
<?php echo "Hi " . $name . "!"; ?>             <!-- . joins strings (not +) -->
<?php echo "Hi $name!"; ?>                     <!-- double quotes fill in variables -->
<?php echo 'Hi $name!'; ?>                     <!-- single quotes DON'T: prints $name literally -->
```

### Jumping in and out of PHP: your `orderprocess.php`
```php
<?php if (empty($custId)) { ... } else { ?>
	<div id="reciept">Your delicious pizza order!</div>   <!-- plain HTML, only shown in the else -->
<?php } ?>
```
You can close `?>` in the middle of an `if`/loop and the HTML in between belongs to that block.

### Form data
```php
$custName = $_POST['customerName'];   // form method="post"  → the input's NAME
$name     = $_GET['name'];            // URL ?name=Jenny       or method="get"
if (isset($_POST['x'])) { ... }       // was it sent at all?
if (empty($_POST['x'])) { ... }       // not sent OR blank OR "0"
```

### Includes (modular site): your `orderform.php`
```php
$path = './';
$pageTitle = "Order more pizza";            // set variables BEFORE the include
include $path . "assets/inc/header.php";    // header.php can now use $pageTitle
...
include $path . "assets/inc/footer.php";
```

### Other things from your files
- `switch($pizzaSize) { case 'P': ... break; default: ... }`: forgetting `break` falls through to the next case.
- Money: `number_format($total, 2)` → `"15.11"` (simpler than `numfmt`, which needs the intl extension).
- `header("Location: ...")` only works if **nothing** was echoed yet. That's why your file starts with `ob_start()`.
- Echo user input safely: `echo htmlspecialchars($row['message']);`. Otherwise someone can type `<script>` into a comment.

### Debug fast
```php
ini_set('display_errors', 1); error_reporting(E_ALL);   // top of file: show errors
var_dump($_POST);   print_r($row);                       // see what's in a variable
```
Blank white page = PHP error with errors hidden → add the two lines above. Most common cause: a missing `;`.

### Links
- PHP manual `echo`: https://www.php.net/manual/en/function.echo.php
- W3Schools PHP forms (`$_GET` / `$_POST`): https://www.w3schools.com/php/php_forms.asp
- W3Schools PHP include: https://www.w3schools.com/php/php_includes.asp
- W3Schools PHP switch: https://www.w3schools.com/php/php_switch.asp
- PHP manual `htmlspecialchars`: https://www.php.net/manual/en/function.htmlspecialchars.php

---

## 8. Adminer: create & import a database

Adminer is the single-page web tool your class uses to manage MySQL. On a shared server you're usually given **one database** (yours is named after your username), so "create a database to a spec" usually means **create the tables** inside it.

### Log in
System: **MySQL** · Server: `localhost` · Username / Password: your DB credentials · Database: your DB name.

### Create a table to a spec: two ways
**A. The form:** click your database → **Create table** → type the table name → add a row per column (name, type, length) → tick **AI** (auto increment) on the id → **Save**.

**B. The SQL command (faster, and you can copy it):** **SQL command** → paste → **Execute**. Your own `comments.sql`:
```sql
CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  `from` VARCHAR(30),
  message MEDIUMTEXT,
  `date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
`from` and `date` are wrapped in **backticks** because they're reserved words in SQL. Do the same in PHP queries.

### Picking types from a spec
| Spec says | Use |
|---|---|
| id / auto-numbered | `INT AUTO_INCREMENT PRIMARY KEY` |
| short text (name, email) | `VARCHAR(50)` (pick a sensible length) |
| long text (comment, bio) | `TEXT` / `MEDIUMTEXT` |
| whole number | `INT` |
| money / decimal | `DECIMAL(6,2)` (6 digits, 2 after the dot) |
| date | `DATE` · date+time `DATETIME` · auto "now" `TIMESTAMP DEFAULT CURRENT_TIMESTAMP` |
| required | add `NOT NULL` |
| yes/no | `TINYINT(1)` or `BOOLEAN` |
| links to another table | `INT` + `FOREIGN KEY (col) REFERENCES other(id)` |

### Insert test rows
**SQL command:**
```sql
INSERT INTO comments (`from`, message) VALUES ('Hitha', 'Hi'), ('Mia', 'I like pancakes');
```
Or click the table → **New item** → fill the form → Save.

### Import a provided `.sql` file
Click **Import** (top-left menu) → **File upload** → **Choose file** → pick the `.sql` → **Execute**. Then refresh and check the tables appear on the left.
- Error *"Table already exists"* → drop the old table first (table → **Alter table** → **Drop**), or delete the `CREATE TABLE` line.
- If the file has `CREATE DATABASE` / `USE otherdb;` at the top and you can't create databases on the shared server, delete those lines and import into your own DB.

### Export (backup / hand-in)
**Export** → Output: *save* · Format: *SQL* → **Export**.

### Links
- Adminer site: https://www.adminer.org/
- W3Schools SQL CREATE TABLE: https://www.w3schools.com/sql/sql_create_table.asp
- W3Schools MySQL data types: https://www.w3schools.com/sql/sql_datatypes.asp
- W3Schools SQL INSERT: https://www.w3schools.com/sql/sql_insert.asp
- W3Schools SQL SELECT / WHERE / ORDER BY: https://www.w3schools.com/sql/sql_select.asp

---

## 9. mysqli: prepared statements, getting data in and out

### Connect (every DB page starts with this)
**Your class rule (−5 points if missed):** the login comes from the secured file already on web01, never typed into your page:
```php
require "../pinclude/.secrets/dbConn.php";   // creates $mysqli
```
That file (`/webspace/hr7514/public_html/pinclude/.secrets/dbConn.php`) contains:
```php
$mysqli = new mysqli("localhost", "hr7514_db_usr", "[password from db.pass]", "hr7514");
```
- `../` = up one folder. Page in `public_html/exam/` → `../`. Page in `public_html/a/b/` → `../../`.
- `require` (not `include`) stops with a clear error if the path is wrong.
- Never upload or zip a copy of dbConn.php.

### Putting data IN: prepared statement (your `ex07/index.php`)
```php
if (!empty($_POST['fName'])) {
	$stmt = $mysqli->prepare("insert into comments(`from`, message) values(?, ?)");  // 1. ? placeholders
	$stmt->bind_param("ss", $_POST['fName'], $_POST['comment']);                      // 2. bind
	$stmt->execute();                                                                 // 3. run
	$stmt->close();
}
```
**Why `?`:** the user's text is sent separately from the SQL, so a name like `'); DROP TABLE comments; --` is stored as text instead of being run. That's SQL injection, and it's why the study guide stresses "the ? with the bind_param()".

### `bind_param` type string: one letter per `?`, in order
| Letter | Type |
|---|---|
| `s` | string (text, dates) |
| `i` | integer |
| `d` | double (decimals / money) |
| `b` | blob (rare) |

Example: `insert into orders(name, qty, price) values(?, ?, ?)` → `bind_param("sid", $name, $qty, $price);`
**Count check:** number of `?` = number of letters = number of variables. A mismatch is the #1 error.

### Getting data OUT, no user input: plain `query` (your `ex07`)
```php
$result = $mysqli->query("select * from comments");
while ($row = $result->fetch_assoc()) {
	echo "<li><strong>" . $row['from'] . ":</strong> " . $row['message'] . " @ " . $row['date'] . "</li>";
}
```
`fetch_assoc()` gives one row at a time as `$row['columnName']` and returns `null` when there are no rows left, which ends the `while`.

### Getting data OUT, with user input: prepared SELECT (likely on the exam)
```php
$stmt = $mysqli->prepare("select * from comments where `from` = ?");
$stmt->bind_param("s", $_GET['name']);
$stmt->execute();
$result = $stmt->get_result();               // turn it into a normal result
while ($row = $result->fetch_assoc()) {
	echo "<p>" . htmlspecialchars($row['message']) . "</p>";
}
$stmt->close();
```
If `get_result()` errors with "undefined method" (the server lacks mysqlnd), use `bind_result` instead:
```php
$stmt->execute();
$stmt->bind_result($from, $message);         // one variable per selected column
while ($stmt->fetch()) {
	echo "<p>$from: $message</p>";
}
```

### Useful extras
```php
$result->num_rows               // how many rows came back → "No comments yet" if 0
$mysqli->insert_id              // the auto-increment id just created
$stmt->affected_rows            // rows changed by insert/update/delete
```
Update / delete follow the same `prepare → bind_param → execute` pattern:
```php
$stmt = $mysqli->prepare("update comments set message = ? where id = ?");
$stmt->bind_param("si", $newMsg, $id);
```

### The whole "form posts to itself" pattern (your ex07)
1. Top of file: connect. If the form was submitted, **insert** (prepared).
2. Middle: **select** everything and echo it in a list or table.
3. Bottom: the form with `action="<?php echo $_SERVER['PHP_SELF']; ?>" method="POST"`.
Because the insert runs before the select, the new comment shows up immediately.

### Traps
- Column names in `$row['...']` must match the table **exactly** (case too).
- Reserved words (`from`, `date`, `order`, `desc`) need backticks in SQL.
- Refreshing after submitting re-posts the form and makes a duplicate row. That's expected in class demos.
- Errors silent? Add right after connecting: `mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);`

### Links
- W3Schools PHP prepared statements (closest to your class code): https://www.w3schools.com/php/php_mysql_prepared_statements.asp
- W3Schools PHP MySQL select: https://www.w3schools.com/php/php_mysql_select.asp
- W3Schools PHP MySQL insert: https://www.w3schools.com/php/php_mysql_insert.asp
- PHP manual `mysqli::prepare`: https://www.php.net/manual/en/mysqli.prepare.php
- PHP manual `bind_param` (type letters): https://www.php.net/manual/en/mysqli-stmt.bind-param.php
- PHP manual `get_result`: https://www.php.net/manual/en/mysqli-stmt.get-result.php
- PHP manual `fetch_assoc`: https://www.php.net/manual/en/mysqli-result.fetch-assoc.php
- Stack Overflow, "How can I prevent SQL injection in PHP?" (prepared statement examples): https://stackoverflow.com/questions/60174/how-can-i-prevent-sql-injection-in-php

---

## 10. Exam-day checklist

**Before the timer starts**
- [ ] Signed in to GitHub (private repo), this guide open in one tab, `snippets/README.md` in another
- [ ] Adminer open and logged in; your DB username/password written down somewhere you can see
- [ ] Editor open, console ready (F12)
- [ ] Know where PHP files must go to run on the server (and the URL to open them)

**Deploying to web01 (needed for every PHP file)**
| Setting | Value |
|---|---|
| Off campus | **Cisco Secure Client → `vpn.rit.edu`** + Duo first |
| Program | **FileZilla**, protocol **SFTP** (File → Site Manager → web01) |
| Host / port | `web01.gccis.rit.edu` / `22` |
| Login | `hr7514` + RIT password |
| Web folder | `/webspace/hr7514/public_html/` = `https://web01.gccis.rit.edu/~hr7514/` |
| Adminer | `https://web01.gccis.rit.edu/~hr7514/adminer.php` (user `hr7514_db_usr`, DB `hr7514`, password in `pinclude/.secrets/db.pass`) |

Example: `/webspace/hr7514/public_html/exam/index.php` → https://web01.gccis.rit.edu/~hr7514/exam/index.php
- FileZilla opens in `/home/stu13/s11/hr7514`, which is **not** the website. Remote box: **Ctrl+A** → `/webspace/hr7514/public_html/` → Enter. Must start with `/webspace`.
- FileZilla: **drag left → right = upload** · right-click → **Create directory and enter it** · **F5 = refresh (NOT upload)** · right-click → **File permissions...**
- Full step-by-step with a fix-it table: [DEPLOY_STEPS.md](DEPLOY_STEPS.md)
- Save → **re-upload (drag to the right, Overwrite)** → refresh the browser (`Ctrl+F5`). Every time.
- `403 Forbidden` → permissions: files `644`, folders `755`.
- Whole site suddenly locked → check for a stray `.htaccess` higher up and rename it (e.g. `.htaccessOld`). FileZilla: **Server → Force showing hidden files** to see it.
- CSS/JS-only pages also work by double-clicking locally. **PHP only works on the server.**
- Turn-in method for the final is still to confirm with the professor (zip on myCourses, live link, or both).

**While working**
- Read every task first. Do the ones you've already practiced first and come back for the rest.
- After each small change: save → refresh → check the console. Don't write 30 lines and then test.
- CSS not applying? Check the `<link>` path, the selector spelling (`#id` vs `.class`), and whether a later rule overrides it.
- JS not running? Console error → read the line number. `null` → wrong ID.
- PHP blank page? Add `ini_set('display_errors', 1);` at the top. Check `;` and `$`.
- Query not working? Paste the SQL into Adminer's **SQL command** first. If it works there, the problem is in your PHP.

---

## 11. All links in one place

**CSS**
- https://developer.mozilla.org/en-US/docs/Web/CSS/position
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries
- https://www.w3schools.com/css/css3_animations.asp
- https://www.w3schools.com/css/css3_mediaqueries_ex.asp
- https://css-tricks.com/snippets/css/a-guide-to-flexbox/
- https://github.com/animate-css/animate.css
- https://github.com/IanLunn/Hover

**JavaScript**
- https://www.w3schools.com/js/js_htmldom.asp
- https://www.w3schools.com/js/js_htmldom_nodes.asp
- https://www.w3schools.com/js/js_htmldom_animate.asp
- https://www.w3schools.com/js/js_timing.asp
- https://www.w3schools.com/js/js_validation.asp
- https://regex101.com/
- https://javascript.info/document

**PHP / Database**
- https://www.w3schools.com/php/php_forms.asp
- https://www.w3schools.com/php/php_includes.asp
- https://www.w3schools.com/php/php_mysql_prepared_statements.asp
- https://www.w3schools.com/php/php_mysql_select.asp
- https://www.php.net/manual/en/mysqli-stmt.bind-param.php
- https://www.php.net/manual/en/mysqli-stmt.get-result.php
- https://www.w3schools.com/sql/sql_create_table.asp
- https://www.w3schools.com/sql/sql_datatypes.asp
- https://www.adminer.org/
