# ISTE 240 Practice Practical: CSS + JavaScript

**Time limit: 75 minutes.** Start a timer, open `starter/` and go.
Write down the clock time when you finish each part so you know where you're slow.
Don't open `solution/` until you're done.

Rules: same as the real final. Internet, your notes and your GitHub are fine. No AI.

The starter `index.html` already has the page content. **Only edit `index.html` where it says `<!-- TODO -->`.** Put CSS in `style.css` and JS in `script.js`.

| Part | Target time | Your time |
|---|---|---|
| A. Positioning | 10 min | |
| B. Transitions & Animations | 12 min | |
| C. Responsive | 10 min | |
| D. DOM Manipulation | 15 min | |
| E. DHTML | 13 min | |
| F. Form & Validation | 15 min | |
| **Total** | **75 min** | |

---

## Part A: Positioning (10 min)
1. Make the `<header id="topbar">` **fixed** to the top of the window, full width, navy background, white text, on top of everything else (z-index). Add padding to the top of `body` so nothing hides under it.
2. Each `.card` must be the positioning parent for its children. Put the `.badge` ("NEW") in the **top-right corner** of its card, 10px from the top and right, red background, white text.
3. The "Back to top" link `#toTop` should stay in the **bottom-right corner of the window** (20px from the bottom and right), even when you scroll.
4. Nudge the `<h2 id="subtitle">` 20px to the right of where it normally sits, **without** taking it out of the flow.

## Part B: Transitions & Animations (12 min)
1. When you hover a `.card`, it should grow to 1.05× size and its background should change to `#ffe8a3`. Both changes should take **0.5 seconds**.
2. The `<h1>` in the header should **slide in from the left** when the page loads (1 second).
3. The "Register" button `#registerBtn` should **pulse** forever: scale 1 → 1.1 → 1 over 1.5 seconds.
4. The `#spinner` div should be a 40×40 circle (border loader) that **spins** forever, 1 full turn per second.
5. When you hover a card, its `.badge` should shake once (use @keyframes).

## Part C: Responsive (10 min)
1. Add the viewport meta tag. *(TODO in index.html)*
2. On desktop, `#cards` shows the 3 cards **side by side** using flexbox with a 20px gap.
3. At **768px or less**, the cards stack into **one column**.
4. At **500px or less**: hide the `<aside id="sidebar">`, and make the `<h1>` font size `1.4em`.

## Part D: DOM Manipulation (15 min)
Use the "Event List" section.
1. Clicking **Add Event** takes the text from `#eventInput` and adds it as a new `<li>` to `#eventList`. Use `createElement` and `createTextNode`. Clear the text box after. If the box is empty, show "Please type an event" in `#eventMsg` in red and don't add anything.
2. Clicking any event `<li>` **removes** it.
3. After every add or remove, `#eventCount` shows how many events are in the list.
4. The `#themeSelect` dropdown has color names. When it changes (`onchange`), set the background color of `#eventSection` to the picked color.
5. Clicking **Highlight All** makes every `<li>` in `#eventList` bold with a yellow background (loop through them).

## Part E: DHTML (13 min)
Use the "Mover" section. `#box` already has `style="position: relative; left: 0px;"`.
1. **Step Right** moves `#box` 20px right per click. **Step Left** moves it 20px left.
2. **Start** animates the box with `setInterval`: it moves 5px every 20ms and **bounces** back when it reaches 0px or 400px. Clicking Start twice must not make it go faster.
3. **Stop** stops it.
4. **Show/Hide Details** toggles `#details` between hidden and shown.
5. When the mouse goes over `#hoverText`, its text turns a random color. When the mouse leaves, it goes back to black.

## Part F: Form & Validation (15 min)
The form `name="signupForm"` should run `validateForm()` on submit and **not submit** if anything is wrong. *(TODO: add the onsubmit in index.html)*

Rules (show each error message in the `<span>` next to the field, and make the bad text fields pink):
1. **Name**: required, letters and spaces only.
2. **Email**: must look like an email (has `@` and a `.` after it).
3. **Age**: a number from 18 to 99.
4. **Year**: one of the radio buttons must be picked.
5. **Major**: dropdown can't be left on "-- Choose --".
6. **Agree**: the checkbox must be checked.
7. Before checking, clear all old pink backgrounds and messages so fixing a field removes its error.
8. If everything passes, **don't actually submit**. Instead show "Thanks, NAME! You're registered." in `#formMsg` in green, using the name they typed. (Hint: show the message, then `return false`.)

---

### When you're done
- Open `solution/` and compare. Don't worry if your code looks different. What matters is whether it works.
- For any part that went over its target time, add what you looked up to your snippets repo.
- Do the practice again in 2-3 days and try to beat your time.
