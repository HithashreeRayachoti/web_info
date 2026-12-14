# Deploying PHP + MySQL to web01: Step by Step (FileZilla)

Everything you need is on this page, so you never have to search mid-exam.
Values match your **Database & FileZilla Guide** (final project setup). **Practice it twice before the exam:** once following every step, once timed. Goal: under 10 minutes from nothing to a working page.

---

## 0. Your values

| What | Value |
|---|---|
| Off campus? | Connect **Cisco Secure Client → `vpn.rit.edu`** + Duo first. On campus: no VPN. |
| SFTP host / port | `web01.gccis.rit.edu` / `22`, protocol **SFTP** |
| SFTP login | `hr7514` + your **RIT** password |
| FileZilla opens in | `/home/stu13/s11/hr7514`. That's your home folder, **NOT** the website. |
| **Website root (server)** | `/webspace/hr7514/public_html/` |
| **Website root (browser)** | `https://web01.gccis.rit.edu/~hr7514/` |
| Adminer | `https://web01.gccis.rit.edu/~hr7514/adminer.php` |
| Adminer login | System `MySQL / MariaDB` · Server `localhost` · User `hr7514_db_usr` · Password *(from `db.pass`)* · Database `hr7514` |
| Secured DB login file | `/webspace/hr7514/public_html/pinclude/.secrets/dbConn.php` (already on the server, creates `$mysqli`) |
| DB password lives in | `pinclude/.secrets/db.pass`. In FileZilla: right-click → **View/Edit** to read it. Never paste it into project files. |

**The path → URL rule:** whatever comes after `public_html/` on the server comes after `~hr7514/` in the browser.
```
SERVER:  /webspace/hr7514/public_html/bookshelf/index.php
BROWSER: https://web01.gccis.rit.edu/~hr7514/bookshelf/index.php
```

---

## 1. The secured login rule (worth 5 points)

Your professor's midterm feedback: **the DB login must come from the external file in `pinclude/.secrets`**. So in every PHP page that needs the database:
```php
require "../pinclude/.secrets/dbConn.php";   // gives you $mysqli
```
- You **don't write a password anywhere** and you **don't upload any dbConn file**. The server already has it.
- `../` = go up one folder. Count how deep your page is inside `public_html/`:

| Your page is at | Use |
|---|---|
| `public_html/final/index.php` | `require "../pinclude/.secrets/dbConn.php";` |
| `public_html/bookshelf/index.php` | `require "../pinclude/.secrets/dbConn.php";` |
| `public_html/ISTE240/exam/index.php` (2 deep) | `require "../../pinclude/.secrets/dbConn.php";` |
| `public_html/final/admin/page.php` (2 deep) | `require "../../pinclude/.secrets/dbConn.php";` |

**Easiest: put exam folders directly inside `public_html/`, so it's always one `../`.**

---

## 2. The whole flow at a glance

```
 ┌──────────────┐   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
 │ 0. VPN       │ → │ 1. Adminer:  │ → │ 2. FileZilla:│ → │ 3. Browser:  │ → │ 4. Work loop │
 │ (off campus) │   │ import/create│   │ /webspace/...│   │ check.php    │   │ save → drag →│
 │              │   │ the tables   │   │ upload files │   │ all green?   │   │ Ctrl+F5      │
 └──────────────┘   └──────────────┘   └──────────────┘   └──────────────┘   └──────────────┘
```

---

## 3. Practice run: deploy the Book Shelf (do this tonight)

### Step 1: Database in Adminer (3 min)
1. Off campus → connect the VPN first.
2. Open **https://web01.gccis.rit.edu/~hr7514/adminer.php** and log in (values in section 0).
3. Left menu → **Import** → under **File upload** click **Choose Files** → pick `setup.sql` from this folder → **Execute**.
4. Green "Query executed OK" message. `books` appears in the left table list (next to `boston_comments`).
5. Click **books** → **Select data**: 3 books.

> **Import fails or isn't there?** Open `setup.sql` in VS Code, copy all, Adminer → **SQL command** → paste → **Execute**.
> `setup.sql` starts with `DROP TABLE IF EXISTS books`, so it only touches `books`, **never** `boston_comments`.

### Step 2: Connect FileZilla (1 min)
1. **File → Site Manager** → your **web01** site → **Connect**. (First time: **New Site** → Protocol **SFTP**, Host `web01.gccis.rit.edu`, Port `22`, Logon Type Normal, User `hr7514`, RIT password → Connect → tick **Always trust this host** → OK.)
2. Worked if the window title says `sftp://hr7514@web01.gccis.rit.edu` and the right side shows `.cache`, `Courses`, `Library`.

### Step 3: Go to the right folders (1 min)
1. Click the **Remote site** box (right) → **Ctrl+A** → type `/webspace/hr7514/public_html/` → **Enter**. (Suggestion list pops up and Enter does nothing? **Esc**, then **Enter**.)
2. ✅ Check the box starts with **`/webspace`**. ❌ `/home/stu13/.../public_html` is a decoy, not your website.
3. You should see `adminer.php`, `ex7`, `final`, `pinclude`.
4. Click the **Local site** box (left) → **Ctrl+A** → type `C:\Users\hitha\Documents\DBMS\php-deploy-practice\` → **Enter**. You should see the `bookshelf` folder.

### Step 4: Upload (1 min)
1. Left side: right-click the **`bookshelf`** folder → **Upload**. FileZilla copies the folder with everything inside it into `public_html/`.
2. Bottom panel: **Queued files** goes to 0, **Failed transfers (0)**.
3. Right side now has a `bookshelf` folder next to `final`. Double-click it: `assets`, `book.php`, `check.php`, `index.php`.

### Step 5: Test (1 min)
1. Open **https://web01.gccis.rit.edu/~hr7514/bookshelf/check.php**
2. You want all green:
   ```
   1. PHP is running: YES
   2. Secured login file found: YES
   3. Database login works: YES
   4. Table books exists: YES (3 rows)
   All good!
   ```
   The first red line tells you which step to fix (section 5).
3. **Go to the site** → table of books. Add a book with the form → it shows in the table **and** in Adminer (**books → Select data**). That proves PHP → database works end to end.

### Step 6: The edit loop (2 min)
1. VS Code: change `<h2>All Books</h2>` in `bookshelf\index.php` to `<h2>My Books</h2>`. **Save.**
2. FileZilla: both sides **inside** `bookshelf` → right-click `index.php` on the left → **Upload** → **Overwrite** (tick **Always use this action** + **Apply to current queue only**) → OK.
3. Status says **File transfer successful**. The **Filesize** matches on both sides.
4. Browser: **Ctrl+F5** → heading changed.

### Step 7: Clean up
Adminer: **books** → **Alter table** → **Drop**. FileZilla: right-click the server `bookshelf` folder → **Delete**. Now do it all again with a timer.

---

## 4. In the exam: the exact order

**First 5 minutes, before any code:**
1. VPN if off campus. Open Adminer and log in in one tab, connect FileZilla.
2. FileZilla right side → `/webspace/hr7514/public_html/` → right-click → **Create directory and enter it** → the folder name the exam asks for (e.g. `exam`). Left side → your local exam folder.
3. Database:
   - Given a `.sql` file → Adminer **Import** it.
   - "Create a table to this spec" → **SQL command** → `CREATE TABLE ...` → **Execute** (see STUDY_GUIDE.md section 8 for types).
   - Confirm: click the table → **Select data** / **Show structure**.
4. Copy `check.php` from this folder into your exam folder, change `'books'` to your exam table's name, upload, open it. **All green = setup done.** Every problem after this is in your code, not the setup.

**While coding:**
- Every DB page: `require "../pinclude/.secrets/dbConn.php";`, never a pasted password.
- Save → **right-click → Upload → Overwrite** → **Ctrl+F5**. Every time.
- Keep `ini_set('display_errors', 1); error_reporting(E_ALL);` at the top while testing.
- Test any SQL in Adminer's **SQL command** first. If it works there, put it in PHP with `?` + `bind_param`.

**Last 5 minutes:**
- Open every page from the **web01** URL (not your laptop) one last time.
- Submit the way the professor asked. Zip only your project folder. **Don't** zip or upload any `pinclude` folder or dbConn copy.

> **Time saver: edit straight on the server.** Once: FileZilla **Edit → Settings → File editing → Use custom editor** → VS Code (usually `C:\Users\hitha\AppData\Local\Programs\Microsoft VS Code\Code.exe`).
> Then right-click a file on the **right** → **View/Edit** → it opens in VS Code → save → FileZilla asks **"Upload the file back to the server?"** → **Yes**.
> Catch: your laptop copy gets out of date. Before zipping, drag the finished files right → left to download them.

---

## 5. Fix-it table

| What you see | Cause | Fix |
|---|---|---|
| FileZilla: **Connection timed out / could not connect** | Off campus without VPN, or wrong host/port/protocol | VPN on. Host `web01.gccis.rit.edu`, port `22`, **SFTP**. |
| FileZilla: **Authentication failed** | Wrong RIT login | Use your **RIT** password, not the DB password. |
| FileZilla: **Disconnected from server** | Idle too long | Normal. Click reconnect or just upload again. |
| **No such file** when typing a path | Typed onto the old path | **Ctrl+A** in the box first, then the full path starting `/webspace`. |
| Uploaded, but nothing changes / **404** | Uploaded into `/home/.../public_html`, or wrong subfolder | Remote box must start with `/webspace/hr7514/public_html/`. Compare path and URL letter by letter. **Case matters** (`Index.php` ≠ `index.php`). |
| Browser shows **PHP code as text** | Opened from your laptop (`file:///C:/...`) | Use the `https://web01.gccis.rit.edu/~hr7514/...` address. |
| **403 Forbidden** | Permissions | Right-click on the right → **File permissions...** → files `644`, folders `755`. |
| **Blank white page** | PHP error, hidden | Add `ini_set('display_errors', 1); error_reporting(E_ALL);` at the top. Usually a missing `;` / `$` / `}`. |
| **Failed opening required '../pinclude/.secrets/dbConn.php'** | Wrong number of `../` | Count folders between your page and `public_html` (section 1). `check.php` line 2 tells you. |
| **Access denied for user** | Password in the server's dbConn.php is wrong | View/Edit `db.pass`, copy it into `pinclude/.secrets/dbConn.php` via View/Edit, save, upload back. |
| **Table '...' doesn't exist** | Not created/imported, or misspelled | Check Adminer's left list. Case matters. |
| **Unknown column '...'** | Name mismatch | Adminer → table → **Show structure**. Backticks for reserved words: `` `from` ``, `` `date` ``, `` `year` ``. |
| **bind_param: Number of variables doesn't match** | `?` count ≠ letters ≠ variables | `"ssii"` = 4 letters = 4 `?` = 4 variables. |
| **Call to a member function ... on bool** | Query/prepare failed | Paste the SQL into Adminer's **SQL command** to see the real error. |
| **Undefined array key "title"** | Form not submitted yet, or `name=` differs | Wrap in `isset(...)`. Match the input's `name` exactly. |
| **Headers already sent** | `header("Location:...")` after output | Redirect before any HTML, or `ob_start();` on line 1. |
| Images/CSS missing live | Subfolder not uploaded, or name case differs | Upload `assets` again. `Photo.jpg` ≠ `photo.jpg` on web01. |
| Whole site locked / **500** | Stray `.htaccess` | **Server → Force showing hidden files**, rename it `.htaccessOld`. |

---

## 6. FileZilla cheat sheet

| Do this | How |
|---|---|
| Connect | **File → Site Manager → web01 → Connect** |
| Go to a server folder | **Remote site** box → **Ctrl+A** → type path → **Enter** (Esc if suggestions block it) |
| New folder on server | right-click right list → **Create directory and enter it** |
| Upload | right-click on the left → **Upload**, or drag left → right |
| Download | right-click on the right → **Download**, or drag right → left |
| Overwrite without asking | **Overwrite** + **Always use this action** + **Apply to current queue only** |
| Did it work? | status: **File transfer successful** · bottom: **Failed transfers (0)** · **Filesize** matches |
| Refresh the list | **F5** (refresh only, NOT upload) |
| Rename / delete | right-click → **Rename** / **Delete** |
| Permissions | right-click → **File permissions...** → `644` files / `755` folders |
| Read the DB password | `pinclude/.secrets/db.pass` → right-click → **View/Edit** (close without saving) |
| Show hidden files | **Server → Force showing hidden files** |

---

## 7. What's in this folder

| File | What it is |
|---|---|
| `setup.sql` | Creates the `books` table + 3 rows. Import in Adminer. Doesn't touch `boston_comments`. |
| `bookshelf/check.php` | Deploy checker: PHP → secured file found → DB login → table exists. Reuse it in the exam. |
| `bookshelf/index.php` | All books (plain query) + add-a-book form (PHP validation + **prepared insert**). |
| `bookshelf/book.php` | One book by `?id=` (**prepared select** + "not found"). |
| `bookshelf/assets/inc/` | `header.php` / `footer.php` includes (use `$pageTitle`, `$path`). |
| `bookshelf/assets/css/style.css` | Styles. |

There's **no dbConn file** in here on purpose: every page uses the secured one already on web01.
