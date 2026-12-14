# ISTE 240 Practice Practical: PHP, Adminer & mysqli

**Time limit: 75 minutes.** Start a timer when you open Adminer. Write down the clock time after each part.
Don't open `solution/` until you're done. Same rules as the final: internet, notes and your GitHub are fine. No AI.

**Setup (not timed). Do it the same way as your exercises:**
1. Off campus → VPN first. Open **FileZilla** → File → Site Manager → **web01** (SFTP, `web01.gccis.rit.edu`, port `22`) → Connect.
2. Right side → **Ctrl+A** in **Remote site** → `/webspace/hr7514/public_html/` → Enter → right-click → **Create directory and enter it** → `phppractice`.
3. Left side: open `starter/`, select everything inside (`Ctrl+A`) and **drag it to the right**. (In FileZilla F5 only refreshes. It does not upload.)
4. Open https://web01.gccis.rit.edu/~hr7514/phppractice/index.php. You should see the orange "RIT Club Hub" header.
5. Every time you save a file: **drag it to the right again (Overwrite), then Ctrl+F5** in the browser. Forgetting to re-upload is the #1 "my change didn't work" cause.

Stuck on uploading? See `DEPLOY_STEPS.md` in the repo root. Uploading and testing on the server is part of what you're practicing: PHP and your database only work on web01, not when you double-click a file.

The header, footer and CSS are already written (`assets/inc/`, `assets/css/`). Look at `header.php` first: it uses `$pageTitle` and `$path`, so every page has to set those **before** including it.

| Part | Target time | Your time |
|---|---|---|
| A. Adminer | 12 min | |
| B. PHP echo & includes | 10 min | |
| C. Getting data out | 18 min | |
| D. Putting data in | 25 min | |
| E. Bonus | 10 min | |
| **Total** | **75 min** | |

---

## Part A: Adminer (12 min)
1. **Import** `provided/clubs.sql` into your database. Check that the `clubs` table has 5 rows.
2. **Create a table** named `members` to this spec:

   | Column | Type | Rules |
   |---|---|---|
   | id | integer | primary key, auto increment |
   | first_name | text up to 30 characters | required |
   | last_name | text up to 30 characters | required |
   | email | text up to 60 characters | required |
   | year | small integer | required |
   | club_id | integer | required |
   | joined | timestamp | defaults to the current time |

3. Using Adminer, **insert 2 members** who belong to the Data Science Club. Look up its `id` in `clubs` first.
4. Every page that uses the database must load the **secured login file** already on web01: `require "../pinclude/.secrets/dbConn.php";`. Don't type a password into any file (−5 points in class). Adminer: `https://web01.gccis.rit.edu/~hr7514/adminer.php`.

## Part B: PHP echo & includes (10 min), `index.php`
1. Set `$path` and `$pageTitle` ("RIT Club Hub - Home"), include the header at the top and the footer at the bottom. The browser tab should show the title.
2. Echo a heading "Welcome to the Club Hub!" and a line "Today is Sunday, December 13, 2026." with **today's real date** (use `date()`).
3. Make an array of 3 officers, role ⇒ name (e.g. "President" ⇒ "Jordan Lee"), and echo them as a `<ul>` list using a loop: **President:** Jordan Lee.
4. Echo "Good morning!" if it's before noon, otherwise "Good afternoon!".

## Part C: Getting data out (18 min)
**`clubs.php`**
1. Include the header and `require` the secured `dbConn.php`. Select every club **sorted by name** and show them in a `<table>` with columns Club, Room, Meets. Each club name links to `club.php?id=` + that club's id.
2. If there are no rows, show "No clubs found." instead of the table. Under the table, show how many clubs there are.

**`club.php`** (e.g. `club.php?id=1`)

3. Using a **prepared statement** with the `id` from the URL, show that club's name (as an `<h2>`), room, meeting day and description. If no club has that id (try `club.php?id=99`), show "Club not found."
4. Under it, using another **prepared statement**, list this club's members as "First Last (year N)", sorted by last name. If there are none, show "No members yet." with a link to `join.php`.

## Part D: Putting data in (25 min), `join.php`
The form posts **to itself**.
1. Make a form with: first name, last name, email, a Year dropdown (1–4), and a Club dropdown whose options are **built from the `clubs` table** (`value` = id, text = name). Both dropdowns start on "-- Choose --".
2. **Sticky form:** if there's an error, the fields keep what the user typed.
3. **Validate in PHP** when the form is submitted: all fields required, email must be valid (`filter_var`), year 1–4, a club picked. Show every error message in red above the form.
4. If everything is valid, **insert** the member with a **prepared statement** and `bind_param`. Pick the right type letters.
5. On success, show "Welcome, NAME! Your member number is N." in green, where N is the new auto-increment id, with a link to that club's page. Clear the form.

**Test it:** join the Game Design Club, then open its page from `clubs.php` and check that you're listed.
**Injection test:** submit the first name `Bob'); DROP TABLE members;--`. With a correct prepared statement it's saved as a normal (weird) name and the table survives.

## Part E: Bonus (10 min)
1. On `clubs.php`, add a search box (`method="get"`). If something was searched, show only clubs whose name **contains** the search text, using a **prepared** `LIKE ?` statement. Keep the search word in the box after searching, and add a "Show all" link.
2. On `club.php`, show the member count in the heading: "Members (2)". Use `count(*)` in SQL, not PHP.

---

### Hints if you're stuck (try first!)
- Change not showing → did you re-upload the file? Refresh with `Ctrl+F5`.
- `403 Forbidden` → folder needs permission `755`, files `644` (FileZilla: right-click → File permissions...).
- Blank page → add `ini_set('display_errors', 1); error_reporting(E_ALL);` at the top.
- `bind_param` error → count your `?`s, type letters and variables. All three must match.
- `year` is a reserved-ish word → wrap it in backticks: `` `year` ``.
- `LIKE` with a prepared statement → the `%` goes in the PHP variable: `$search = "%" . $_GET['q'] . "%";`
- Escape anything you echo that a user typed: `htmlspecialchars()`.

### When you're done
Compare with `solution/` (it has `members.sql` for Part A). Add anything you had to look up to your snippets, and redo the slow parts in a couple of days.
