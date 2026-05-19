# 📚 Study Buddy

> Your go-to helper for students — built entirely with Vanilla HTML, CSS & JavaScript.

A feature-rich single-page web application demonstrating core JavaScript concepts across a full university syllabus (Lectures 1–45).

---

## 🚀 Features

| Feature | Description |
|---|---|
| ✅ Task Manager | Add tasks with priority, subject & due dates. Filter and track completion. |
| ⏱️ Pomodoro Timer | Customisable focus/break timer with SVG ring animation and session log. |
| 🃏 Flashcards | Create Q&A cards, flip them, mark as known, shuffle and search. |
| 📝 Quick Notes | Save colour-coded notes with subject tags and search. |
| 🧠 JS Quiz | 10-question quiz loaded via a simulated async Promise. |
| 📊 Progress | Live stats, task completion bar, activity log and JSON export. |
| 🌙 Dark/Light Theme | Toggle theme persisted to localStorage. |
| 💾 Persistent Storage | All data saved to `localStorage` — survives page refresh. |

---

## 📂 Project Structure

```
study-buddy/
├── index.html    ← HTML structure & layout
├── style.css     ← All styling (CSS variables, dark/light themes)
├── script.js     ← All JavaScript logic (heavily commented)
└── README.md     ← This file
```

---

## 🛠️ How to Run

1. **Clone or download** this repository
2. Open the `study-buddy/` folder in **VS Code**
3. Install the **Live Server** extension (if not already installed)
4. Right-click `index.html` → **Open with Live Server**
5. Or simply **double-click** `index.html` to open in any browser

> ⚠️ All three files (`index.html`, `style.css`, `script.js`) must be in the **same folder**.

---

## 📖 Syllabus Coverage

Every concept from the course is demonstrated in `script.js` with clear comments showing which lecture it maps to.

### Lectures 1–4 · JavaScript Basics
- `const`, `let`, `var` — scope and mutability
- All 7 primitive types: `String`, `Number`, `Boolean`, `null`, `undefined`, `Symbol`, `BigInt`
- ES6+ features: template literals, shorthand properties, arrow functions

### Lectures 5–8 · Operators, Control Flow & Reference Types
- Logical (`&&`, `||`), comparison, ternary operators
- `if/else`, `switch` statements
- Loops: `for...of`, `forEach`, `while` (via timer interval)
- `console.log()`, `console.warn()`, `console.error()`, `console.table()`
- Reference types: Arrays (`tasks[]`, `cards[]`) and Objects (`timerState`, `quizState`)

### Lectures 9–12 · Functions & Scope
- Function declarations, expressions, and IIFEs
- Default arguments (`addTask(text, subject = '', ...)`)
- Call by value (primitives) vs call by reference (objects/arrays)
- Recursive function (`totalChars()`)

### Lectures 13–16 · Advanced Functions & Closures
- Function declarations vs expressions (`renderAll` vs `initTheme`)
- Arrow functions with lexical `this`
- Block scope (`let`/`const`) vs function scope
- Closures: `makeToast()`, `fcSearchQuery`, `noteSearchQuery`

### Lectures 17–18 · Higher-Order Functions
- `map()` — render flashcard and quiz option elements
- `filter()` — task filtering, note search, flashcard search
- `reduce()` — count remaining tasks
- `sort()` — priority sorting, card shuffling

### Lectures 19–22 · Destructuring, Copy & JSON
- Object destructuring: `const { questions, current } = quizState`
- Deep copy via `JSON.parse(JSON.stringify(...))` — `addTask()`, quiz load
- Shallow copy via `Object.assign()` — `demonstrateCopies()`
- `JSON.stringify()` & `JSON.parse()` — localStorage, data export

### Lectures 23–26 · DOM Manipulation
- Selectors: `querySelector()`, `querySelectorAll()`, `getElementById()`
- Read/write HTML: `innerHTML`, `textContent`
- Read/write CSS: `element.style.width`, `classList.add/remove/toggle`
- Creating nodes: `createElement()`, `appendChild()`, `insertBefore()`, `removeChild()`

### Lectures 27–30 · Events & Validation
- `addEventListener()` throughout
- Event Delegation: `#mainNav`, `#taskList`, `#taskFilter`, `#notesList`
- Event Bubbling & `stopPropagation()` — flashcard "Known" button
- Form validation: task form, flashcard form, notes form

### Lectures 31–34 · BOM
- `window.setTimeout()`, `window.setInterval()`, `window.clearInterval()`
- `localStorage.setItem()`, `getItem()`, `clear()`
- `window.confirm()` — clear all data prompt
- `new Date()`, `toLocaleDateString()`, `toLocaleTimeString()`
- `window.navigator` — available on `window` object
- `URL.createObjectURL()` — JSON file download

### Lectures 35–40 · Asynchronous JavaScript
- Callback pattern: `asyncSave(callback)`
- Promises: `loadQuizQuestions()` returns a Promise
- `.then()` / `.catch()` chain — quiz start
- `setTimeout` inside Promise — simulates async API call
- Event loop: all UI updates happen asynchronously via callbacks

---

## 🧠 Key JavaScript Concepts at a Glance

```js
// Closure
function makeToast(message) {
  return function () { /* accesses message from outer scope */ };
}

// Higher-Order Functions
const doneTasks  = tasks.filter(t => t.done);
const taskLabels = tasks.map(t => t.text);
const count      = tasks.reduce((acc, t) => acc + (t.done ? 0 : 1), 0);

// Deep vs Shallow Copy
const shallow = Object.assign({}, obj);         // nested refs shared
const deep    = JSON.parse(JSON.stringify(obj)); // fully independent

// Promise (Async JS)
loadQuizQuestions()
  .then(questions => renderQuestion(questions))
  .catch(err      => console.error(err));

// Event Delegation
document.getElementById('taskList').addEventListener('click', e => {
  const btn = e.target.closest('.del-btn');
  if (btn) deleteTask(Number(btn.dataset.id));
});
```

---

## 🌐 Technologies Used

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox, animations, backdrop-filter
- **Vanilla JavaScript (ES6+)** — no frameworks, no libraries

---

## 📤 Deploying to GitHub Pages

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Set source to **main branch / root**
4. Your app will be live at `https://yourusername.github.io/study-buddy/`

---

*Built as a JavaScript course project demonstrating Lectures 1–45.*