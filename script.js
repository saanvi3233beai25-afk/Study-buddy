/*
 * ============================================================
 *  STUDY BUDDY — script.js
 *  A full JavaScript project demonstrating:
 *
 *  Lectures 1–4  : ES6+ syntax, let/const/var, primitive types
 *  Lectures 5–8  : Operators, control flow, loops, console methods,
 *                  reference types (arrays & objects)
 *  Lectures 9–12 : Functions, arguments, scope, recursion,
 *                  call-by-value vs call-by-reference
 *  Lectures 13–16: Function declarations vs expressions, arrow
 *                  functions, closures, block/function scope
 *  Lectures 17–18: Higher-order functions: map, filter, reduce, sort
 *  Lectures 19–22: Destructuring, deep/shallow copy, JSON
 *  Lectures 23–26: DOM manipulation, selectors, creating nodes
 *  Lectures 27–30: Event handling, bubbling, delegation, validation
 *  Lectures 31–34: BOM – window, localStorage, timers, location
 *  Lectures 35–40: Async JS – callbacks, Promises, event loop
 * ============================================================
 */

'use strict'; // Enables strict mode — good practice (Lec 1)

/* ─────────────────────────────────────────────
   LECTURE 1–4 · ES6+ Syntax & Data Types
   ─────────────────────────────────────────────
   const  = block-scoped, cannot be reassigned
   let    = block-scoped, can be reassigned
   var    = function-scoped (avoid in modern JS)

   Primitive types: String, Number, Boolean,
   null, undefined, Symbol, BigInt
   Reference types: Array, Object (below)
───────────────────────────────────────────── */

// Primitive type examples
const APP_NAME   = 'Study Buddy';          // String
const VERSION    = 1.0;                    // Number
let   isDarkMode = true;                   // Boolean
const EMPTY_VAL  = null;                   // null (intentional absence)
let   notSet;                              // undefined (not yet assigned)
const APP_ID     = Symbol('studyBuddy');   // Symbol (unique identifier)
const BIG_NUM    = 9007199254740993n;      // BigInt (arbitrarily large integer)

console.log(`${APP_NAME} v${VERSION} loaded`);      // console.log (Lec 8)
console.table({ isDarkMode, EMPTY_VAL, notSet });    // console.table (Lec 8)

/* ─────────────────────────────────────────────
   LECTURE 5–8 · Reference Types: Arrays & Objects
   These are the core data stores for the app.
───────────────────────────────────────────── */

// Reference type — Array (Lec 8)
let tasks    = [];   // each item: { id, text, subject, priority, due, done }
let cards    = [];   // each item: { id, subject, q, a, known }
let notes    = [];   // each item: { id, title, subject, body, color, date }
let sessions = [];   // each item: { type, time, label }
let leaderboard = []; // each item: { name, score, total, date }

// Reference type — Object (Lec 8)
const quizState = {
  questions:   [],
  current:     0,
  score:       0,
  answered:    false,
  timerInterval: null,
  timeLeft:    15,
};

const appStats = {
  totalSessions: 0,
  bestQuizScore: null,
};

/* ─────────────────────────────────────────────
   LECTURE 31–34 · BOM — localStorage (window API)
   localStorage persists data across page reloads.
   Uses JSON.stringify / JSON.parse (Lec 19–22).
───────────────────────────────────────────── */

// Call-by-reference: objects/arrays passed to these functions
// are not copied — we get a reference to the same data.

function saveToStorage() {
  localStorage.setItem('sb_tasks',       JSON.stringify(tasks));
  localStorage.setItem('sb_cards',       JSON.stringify(cards));
  localStorage.setItem('sb_notes',       JSON.stringify(notes));
  localStorage.setItem('sb_sessions',    JSON.stringify(sessions));
  localStorage.setItem('sb_stats',       JSON.stringify(appStats));
  localStorage.setItem('sb_leaderboard', JSON.stringify(leaderboard));
}

function loadFromStorage() {
  tasks       = JSON.parse(localStorage.getItem('sb_tasks'))       || [];
  cards       = JSON.parse(localStorage.getItem('sb_cards'))       || [];
  notes       = JSON.parse(localStorage.getItem('sb_notes'))       || [];
  sessions    = JSON.parse(localStorage.getItem('sb_sessions'))    || [];
  leaderboard = JSON.parse(localStorage.getItem('sb_leaderboard')) || [];
  const storedStats = JSON.parse(localStorage.getItem('sb_stats'));
  if (storedStats) Object.assign(appStats, storedStats);
}

/* ─────────────────────────────────────────────
   LECTURE 13–16 · Closures
   A closure is a function that remembers the
   variables from its outer (enclosing) scope
   even after that scope has finished executing.
───────────────────────────────────────────── */

// makeToast is a factory function — it returns a function (closure)
// The returned function still has access to `message` and `duration`
function makeToast(message, duration = 3000) {
  return function () {              // Function Expression (Lec 13)
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    // BOM: window.setTimeout (Lec 31–34)
    window.setTimeout(() => {
      toast.classList.add('hidden');
    }, duration);
  };
}

// Convenience wrapper — calls the closure immediately
function showToast(message) {
  const show = makeToast(message);  // closure created
  show();                            // closure called
}

/* ─────────────────────────────────────────────
   LECTURE 35–40 · Async JS — Promise + Callback
   Simulates a "save" delay using a Promise.
───────────────────────────────────────────── */

// Promise (Lec 35–40): represents a future value
function asyncSave(callback) {
  return new Promise((resolve, reject) => {
    // window.setTimeout is a BOM timer (Lec 31–34)
    window.setTimeout(() => {
      try {
        saveToStorage();    // actual save
        resolve('saved');   // Promise fulfilled
        if (callback) callback(null, 'saved'); // callback pattern (Lec 35)
      } catch (err) {
        reject(err);        // Promise rejected
        if (callback) callback(err, null);
      }
    }, 80); // tiny artificial delay to demonstrate async behaviour
  });
}

// Helper that uses .then() / .catch() (Promise lifecycle, Lec 35–40)
function persistData(label = '') {
  asyncSave()
    .then(() => {
      if (label) console.log(`✅ Saved: ${label}`);
      updateHeroStats();
      updateProgressSection();
    })
    .catch(err => console.error('Save error:', err)); // console.error (Lec 8)
}

/* ─────────────────────────────────────────────
   LECTURE 23–26 · DOM — Selectors & Navigation
───────────────────────────────────────────── */

// querySelector returns the FIRST matching element (Lec 23–26)
// querySelectorAll returns a NodeList of ALL matches
const mainNav    = document.querySelector('#mainNav');       // by ID
const allSections = document.querySelectorAll('.section');   // by class

// getElementById — older but faster selector (Lec 23–26)
const themeToggle = document.getElementById('themeToggle');

/* ─────────────────────────────────────────────
   LECTURE 13–16 · Arrow Function + Lexical this
   Arrow functions do NOT have their own `this`.
   They inherit `this` from the surrounding scope.
───────────────────────────────────────────── */

// show() — Arrow function (Lec 13–16)
const show = (id) => {
  // LOOP: for...of over NodeList (Lec 5–8)
  for (const section of allSections) {
    section.classList.remove('active');
  }
  // Logical operator: short-circuit evaluation (Lec 5–8)
  const target = document.getElementById(id);
  target && target.classList.add('active');

  // for...of + querySelectorAll (Lec 5–8)
  for (const btn of document.querySelectorAll('.nav-btn')) {
    btn.classList.remove('active');
    // dataset reads the data-target attribute (Lec 23–26)
    if (btn.dataset.target === id) btn.classList.add('active');
  }
};

/* ─────────────────────────────────────────────
   LECTURE 27–30 · Event Delegation
   Instead of adding a click listener to each
   nav button, we listen on the PARENT (#mainNav).
   The event bubbles up and we check the target.
───────────────────────────────────────────── */
mainNav.addEventListener('click', function (event) {
  // event.target is the element that was actually clicked
  const btn = event.target.closest('.nav-btn');
  if (!btn) return;                       // guard clause
  const target = btn.dataset.target;
  if (target) show(target);
});

/* ─────────────────────────────────────────────
   LECTURE 27–30 · Event Delegation on Feature Cards
───────────────────────────────────────────── */
document.querySelector('.feature-cards') &&
  document.querySelector('.feature-cards').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (card && card.dataset.target) show(card.dataset.target);
  });

/* ─────────────────────────────────────────────
   LECTURE 31–34 · BOM — Theme (window, document)
───────────────────────────────────────────── */
themeToggle.addEventListener('click', () => {
  // document.body is a BOM/DOM property (Lec 31)
  document.body.classList.toggle('light-theme');
  isDarkMode = !isDarkMode;          // mutate let variable (Lec 1–4)
  // Ternary operator (Lec 5–8)
  themeToggle.textContent = isDarkMode ? '🌙' : '☀️';
  localStorage.setItem('sb_theme', isDarkMode ? 'dark' : 'light');
});

/* ═══════════════════════════════════════════
   ✅  TASK MANAGER
   Demonstrates: form validation, DOM creation,
   event delegation, filter with higher-order
   functions, closures, spread/deep-copy.
═══════════════════════════════════════════ */

// LECTURE 27–30 · Form Validation
function validateTaskForm() {
  const text = document.getElementById('todoInput').value.trim();
  const errEl = document.getElementById('taskFormError');

  // if / else control flow (Lec 5–8)
  if (!text) {
    errEl.textContent = '⚠️ Task description cannot be empty.';
    errEl.classList.remove('hidden');
    return false; // early return
  }
  errEl.classList.add('hidden');
  return true;
}

// LECTURE 9–12 · Function Declaration + default argument
function addTask(text, subject = '', priority = 'medium', due = '') {
  // Passing primitives = call by VALUE — original strings unchanged (Lec 9–12)
  const task = {
    id:       Date.now(),        // Number
    text:     text.trim(),       // String
    subject:  subject.trim(),    // String
    priority,                    // ES6 shorthand property
    due,
    done:     false,             // Boolean
  };

  // LECTURE 19–22 · Deep Copy via JSON round-trip
  // This ensures the stored object is fully independent
  const deepCopy = JSON.parse(JSON.stringify(task));
  tasks.push(deepCopy);

  logActivity(`📋 Task added: "${text.trim()}"`);
  persistData('task');
  renderTasks();
}

document.getElementById('addTaskBtn').addEventListener('click', () => {
  if (!validateTaskForm()) return;
  const text     = document.getElementById('todoInput').value;
  const subject  = document.getElementById('todoSubject').value;
  const priority = document.getElementById('todoPriority').value;
  const due      = document.getElementById('todoDue').value;
  addTask(text, subject, priority, due);
  // Clear inputs
  ['todoInput','todoSubject','todoDue'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('todoPriority').value = 'medium';
  showToast('Task added!');
});

// Enter key support
document.getElementById('todoInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('addTaskBtn').click();
});

// LECTURE 17–18 · Higher-order functions: filter, sort
function getFilteredTasks(filter) {
  // filter() returns a NEW array (Lec 17–18)
  let filtered = tasks.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'done')   return t.done;
    if (filter === 'high')   return t.priority === 'high';
    return true; // 'all'
  });

  // sort() sorts in place — sorts high priority first (Lec 17–18)
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  filtered.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return filtered;
}

// Active filter state — closure variable
let activeFilter = 'all';

// LECTURE 27–30 · Event Delegation on filter bar
document.getElementById('taskFilter').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTasks();
});

// LECTURE 23–26 · DOM: Creating and appending nodes
function renderTasks() {
  const list    = document.getElementById('taskList');
  const filtered = getFilteredTasks(activeFilter);

  // innerHTML = '' clears all child nodes (Lec 23–26)
  list.innerHTML = '';

  if (filtered.length === 0) {
    // createElement + textContent (Lec 23–26)
    const li = document.createElement('li');
    li.className   = 'empty-msg';
    li.textContent = activeFilter === 'done' ? '🎉 No completed tasks yet.' : 'No tasks here!';
    list.appendChild(li); // append node (Lec 23–26)
    updateTaskCount();
    return;
  }

  // LOOP: forEach (Lec 5–8)
  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item priority-${task.priority}${task.done ? ' done' : ''}`;
    li.dataset.id = task.id;   // store id in data attribute

    // Check if overdue
    let dueHTML = '';
    if (task.due) {
      const now     = new Date();
      const dueDate = new Date(task.due);
      // Comparison operator (Lec 5–8)
      const isOverdue = !task.done && dueDate < now;
      dueHTML = `<span class="task-due ${isOverdue ? 'overdue' : ''}">
        ${isOverdue ? '⚠️' : '📅'} ${task.due}
      </span>`;
    }

    // Template literal (ES6, Lec 1–4)
    li.innerHTML = `
      <input type="checkbox" ${task.done ? 'checked' : ''}>
      <div class="task-info">
        <span class="task-text">${task.text}</span>
        <span class="task-meta">
          ${task.subject ? `<span class="task-subject">${task.subject}</span>` : ''}
          ${dueHTML}
        </span>
      </div>
      <button class="del-btn">✕</button>
    `;
    list.appendChild(li);
  });

  updateTaskCount();
}

// LECTURE 27–30 · Event Delegation on task list
document.getElementById('taskList').addEventListener('change', e => {
  if (e.target.type === 'checkbox') {
    const id   = Number(e.target.closest('li').dataset.id);
    // LECTURE 17–18 · find (HOF)
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.done = e.target.checked;  // mutation (call by reference)
      persistData();
      renderTasks();
    }
  }
});

document.getElementById('taskList').addEventListener('click', e => {
  if (e.target.classList.contains('del-btn')) {
    const id = Number(e.target.closest('li').dataset.id);
    // LECTURE 17–18 · filter (HOF)
    tasks = tasks.filter(t => t.id !== id);
    logActivity('🗑️ Task removed');
    persistData('delete task');
    renderTasks();
    showToast('Task removed.');
  }
});

document.getElementById('clearDoneBtn').addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  persistData('clear done');
  renderTasks();
  showToast('Done tasks cleared!');
});

function updateTaskCount() {
  // LECTURE 17–18 · reduce() counts incomplete tasks
  const remaining = tasks.reduce((acc, t) => acc + (t.done ? 0 : 1), 0);
  const total     = tasks.length;
  // Ternary operator (Lec 5–8)
  document.getElementById('taskCount').textContent =
    total === 0       ? '0 tasks' :
    remaining === 0   ? '🎉 All done!' :
                        `${remaining} of ${total} remaining`;
}

/* ═══════════════════════════════════════════
   ⏱️  POMODORO TIMER
   Demonstrates: BOM timers, closures,
   SVG DOM manipulation, Promises, var vs let.
═══════════════════════════════════════════ */

// Timer state object — reference type (Lec 5–8)
const timerState = {
  interval:   null,     // holds setInterval reference (BOM, Lec 31–34)
  timeLeft:   25 * 60,  // seconds
  isBreak:    false,
  totalTime:  25 * 60,
  isRunning:  false,
};

// LECTURE 13–16 · Arrow function — single-line return
const formatTime = s =>
  `${String(Math.floor(s / 60)).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`;

function getFocusMins() { return parseInt(document.getElementById('focusMins').value) || 25; }
function getBreakMins() { return parseInt(document.getElementById('breakMins').value) || 5;  }

// LECTURE 23–26 · Read/write CSS through JS (SVG ring)
function updateRing() {
  const circumference = 553; // 2 * π * 88 ≈ 553
  const fraction      = timerState.timeLeft / timerState.totalTime;
  const offset        = circumference * (1 - fraction);
  const ring          = document.getElementById('ringProgress');
  // Directly writing CSS property via JS (Lec 23–26)
  ring.style.strokeDashoffset = offset;
  ring.style.stroke = timerState.isBreak ? '#f5a623' : '#00d4aa';
}

function updateTimerDisplay() {
  document.getElementById('timerDisplay').textContent = formatTime(timerState.timeLeft);
  document.getElementById('timerMode').textContent    = timerState.isBreak ? '☕ Break Time' : '🎯 Focus Session';
  document.getElementById('timerLabel').textContent   = timerState.isRunning ? 'Running...' : 'Paused';
  document.getElementById('sessionCount').textContent = appStats.totalSessions;
  updateRing();
}

function startTimer() {
  if (timerState.isRunning) return;  // guard (Lec 5–8)
  timerState.isRunning = true;
  timerState.totalTime = timerState.timeLeft;

  // BOM: setInterval (Lec 31–34)
  timerState.interval = window.setInterval(() => {
    timerState.timeLeft--;
    updateTimerDisplay();

    // switch statement (Lec 5–8)
    if (timerState.timeLeft <= 0) {
      window.clearInterval(timerState.interval);
      timerState.isRunning = false;

      switch (timerState.isBreak) {
        case false: // focus session ended
          appStats.totalSessions++;
          logSession('🎯 Focus', getFocusMins());
          logActivity(`⏱️ Focus session #${appStats.totalSessions} complete`);
          timerState.isBreak  = true;
          timerState.timeLeft = getBreakMins() * 60;
          timerState.totalTime = timerState.timeLeft;
          persistData('session');
          showToast('✅ Focus done! Break time.');
          break;

        case true: // break ended
          logSession('☕ Break', getBreakMins());
          timerState.isBreak  = false;
          timerState.timeLeft = getFocusMins() * 60;
          timerState.totalTime = timerState.timeLeft;
          showToast('⏰ Break over! Focus up.');
          break;
      }
      updateTimerDisplay();
    }
  }, 1000);

  updateTimerDisplay();
}

function pauseTimer() {
  window.clearInterval(timerState.interval);  // BOM (Lec 31–34)
  timerState.isRunning = false;
  document.getElementById('timerLabel').textContent = 'Paused';
}

function resetTimer() {
  window.clearInterval(timerState.interval);
  timerState.isRunning = false;
  timerState.isBreak   = false;
  timerState.timeLeft  = getFocusMins() * 60;
  timerState.totalTime = timerState.timeLeft;
  updateTimerDisplay();
}

// Attach timer button events
document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);

function logSession(type, mins) {
  const now   = new Date();
  // BOM: Date object (Lec 31–34)
  const label = `${now.toLocaleTimeString()} — ${type} (${mins} min)`;
  sessions.unshift({ type, time: now.toISOString(), label }); // unshift adds to front

  const log = document.getElementById('sessionLog');
  log.innerHTML = '';

  // LOOP: for...of (Lec 5–8)
  for (const s of sessions.slice(0, 20)) {
    const div = document.createElement('div');
    div.className   = 'log-entry';
    div.innerHTML   = `<span class="log-icon">${s.type.includes('Focus') ? '🎯' : '☕'}</span> ${s.label}`;
    log.appendChild(div);
  }
}

/* ═══════════════════════════════════════════
   🃏  FLASHCARDS
   Demonstrates: Array destructuring, shallow
   vs deep copy, map(), filter(), sort(),
   closure for search state, DOM events.
═══════════════════════════════════════════ */

// LECTURE 9–12 · Function with multiple required + default args
function addCard(subject, q, a) {
  // LECTURE 19–22 · Object Destructuring (creating the object)
  const card = { id: Date.now(), subject, q, a, known: false };
  cards.push(card);
  logActivity(`🃏 Card added: "${q.substring(0, 30)}..."`);
  persistData('card');
  renderCards();
  updateFcStats();
}

document.getElementById('addCardBtn').addEventListener('click', () => {
  const subject = document.getElementById('fcSubject').value.trim();
  const q       = document.getElementById('fcQ').value.trim();
  const a       = document.getElementById('fcA').value.trim();
  const errEl   = document.getElementById('fcFormError');

  // Validation — if/else (Lec 5–8)
  if (!q || !a) {
    errEl.textContent = '⚠️ Both Question and Answer are required.';
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');

  addCard(subject, q, a);
  document.getElementById('fcSubject').value = '';
  document.getElementById('fcQ').value = '';
  document.getElementById('fcA').value = '';
  showToast('Flashcard added!');
});

// LECTURE 13–16 · Closure — searchQuery persists across calls
let fcSearchQuery = '';
document.getElementById('fcSearch').addEventListener('input', function () {
  fcSearchQuery = this.value.toLowerCase();  // closure variable
  renderCards();
});

// LECTURE 17–18 · sort() — shuffles array in place using Math.random
document.getElementById('shuffleBtn').addEventListener('click', () => {
  // Fisher-Yates shuffle using sort (simplified)
  cards.sort(() => Math.random() - 0.5);
  renderCards();
  showToast('Cards shuffled!');
});

document.getElementById('clearKnownBtn').addEventListener('click', () => {
  cards = cards.filter(c => !c.known); // filter (Lec 17–18)
  persistData('remove known');
  renderCards();
  updateFcStats();
  showToast('Known cards removed!');
});

function renderCards() {
  const area = document.getElementById('flashcardArea');

  // LECTURE 17–18 · filter() — searches by q/a/subject
  const visible = cards.filter(c =>
    !fcSearchQuery ||
    c.q.toLowerCase().includes(fcSearchQuery) ||
    c.a.toLowerCase().includes(fcSearchQuery) ||
    c.subject.toLowerCase().includes(fcSearchQuery)
  );

  if (visible.length === 0) {
    area.innerHTML = `<p class="empty-msg">${fcSearchQuery ? 'No cards match your search.' : 'No cards yet. Add one above!'}</p>`;
    return;
  }

  area.innerHTML = '';

  // LECTURE 17–18 · map() — transforms each card into a DOM element
  visible.map(card => {
    const div = document.createElement('div');
    div.className = `flashcard${card.known ? ' known' : ''}`;
    div.dataset.id = card.id;
    div.innerHTML = `
      <div class="flashcard-inner">
        <div class="flashcard-front">
          ${card.subject ? `<span class="fc-subject-tag">${card.subject}</span>` : ''}
          <strong>${card.q}</strong>
        </div>
        <div class="flashcard-back">
          <p>${card.a}</p>
          <div class="fc-actions">
            <button class="fc-know-btn">${card.known ? '↩ Unmark' : '✅ Known'}</button>
          </div>
        </div>
      </div>
    `;
    // Flip on click
    div.addEventListener('click', () => div.classList.toggle('flipped'));
    // Known button — stop propagation so card doesn't flip back (Lec 27–30)
    div.querySelector('.fc-know-btn').addEventListener('click', function (e) {
      e.stopPropagation();           // stop event bubbling (Lec 27–30)
      const id   = Number(div.dataset.id);
      const card = cards.find(c => c.id === id);
      if (card) {
        card.known = !card.known;
        persistData();
        renderCards();
        updateFcStats();
      }
    });
    area.appendChild(div);
    return div; // map() return value (though we use side effects here)
  });
}

function updateFcStats() {
  const total     = cards.length;
  const known     = cards.filter(c => c.known).length; // filter (Lec 17–18)
  const remaining = total - known;
  document.getElementById('fcTotal').textContent     = total;
  document.getElementById('fcKnown').textContent     = known;
  document.getElementById('fcRemaining').textContent = remaining;
}

/* ═══════════════════════════════════════════
   📝  NOTES
   Demonstrates: form validation, search with
   closures, color theming via CSS classes,
   DOM read/write, Date object (BOM).
═══════════════════════════════════════════ */

document.getElementById('addNoteBtn').addEventListener('click', () => {
  const title   = document.getElementById('noteTitle').value.trim();
  const subject = document.getElementById('noteSubject').value.trim();
  const body    = document.getElementById('noteBody').value.trim();
  const color   = document.getElementById('noteColor').value;
  const errEl   = document.getElementById('noteFormError');

  // Form validation (Lec 27–30)
  if (!title && !body) {
    errEl.textContent = '⚠️ Please add a title or some content.';
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');

  // LECTURE 31–34 · BOM — Date object
  const now  = new Date();
  const date = now.toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' });

  const note = { id: Date.now(), title: title || 'Untitled', subject, body, color, date };
  notes.unshift(note); // add to front

  ['noteTitle','noteSubject','noteBody'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('noteColor').value = 'default';

  logActivity(`📝 Note saved: "${note.title}"`);
  persistData('note');
  renderNotes();
  showToast('Note saved!');
});

// Closure — search state persists
let noteSearchQuery = '';
document.getElementById('noteSearch').addEventListener('input', function () {
  noteSearchQuery = this.value.toLowerCase();
  renderNotes();
});

function renderNotes() {
  const list = document.getElementById('notesList');
  list.innerHTML = '';

  // LECTURE 17–18 · filter()
  const visible = notes.filter(n =>
    !noteSearchQuery ||
    n.title.toLowerCase().includes(noteSearchQuery) ||
    n.body.toLowerCase().includes(noteSearchQuery) ||
    n.subject.toLowerCase().includes(noteSearchQuery)
  );

  if (visible.length === 0) {
    list.innerHTML = `<p class="empty-msg">${noteSearchQuery ? 'No matching notes.' : 'No notes yet. Save one above!'}</p>`;
    return;
  }

  visible.forEach(note => {
    const div = document.createElement('div');
    div.className = `note-card color-${note.color}`;
    div.innerHTML = `
      <div class="note-card-header">
        <h4>${note.title}</h4>
        ${note.subject ? `<span class="note-subject">${note.subject}</span>` : ''}
      </div>
      <p>${note.body || '<em>No content</em>'}</p>
      <p class="note-date">📅 ${note.date}</p>
      <button class="del-btn" data-id="${note.id}">🗑️ Delete</button>
    `;
    list.appendChild(div);
  });
}

// Event Delegation on notes list (Lec 27–30)
document.getElementById('notesList').addEventListener('click', e => {
  const btn = e.target.closest('.del-btn');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  notes = notes.filter(n => n.id !== id);
  logActivity('🗑️ Note deleted');
  persistData('delete note');
  renderNotes();
  showToast('Note deleted.');
});

/* ═══════════════════════════════════════════
   🧠  QUIZ
   Demonstrates: arrays of objects, closures,
   Promises (async question loading), map(),
   event handling, conditional logic.
═══════════════════════════════════════════ */

// LECTURE 5–8 · Array of Objects — Quiz questions
const QUIZ_BANK = [
  {
    topic: 'Variables & Scope',
    q: 'Which keyword creates a block-scoped variable that CANNOT be reassigned?',
    options: ['var', 'let', 'const', 'static'],
    answer: 2,
    explanation: '`const` is block-scoped and cannot be reassigned after declaration (though objects it points to can be mutated).'
  },
  {
    topic: 'Data Types',
    q: 'Which of these is NOT a primitive type in JavaScript?',
    options: ['Symbol', 'BigInt', 'Array', 'undefined'],
    answer: 2,
    explanation: 'Arrays are reference (object) types. Symbol, BigInt, and undefined are all primitives.'
  },
  {
    topic: 'Functions',
    q: 'Arrow functions have their own `this` binding.',
    options: ['True', 'False', 'Only in strict mode', 'Only with class syntax'],
    answer: 1,
    explanation: 'Arrow functions do NOT have their own `this`. They inherit `this` lexically from their surrounding scope.'
  },
  {
    topic: 'Closures',
    q: 'What does a closure allow a function to do?',
    options: [
      'Run faster than normal functions',
      'Access variables from its outer scope after that scope has returned',
      'Create new HTML elements automatically',
      'Override the global `this` value'
    ],
    answer: 1,
    explanation: 'A closure gives a function access to variables from its enclosing scope, even after the outer function has finished executing.'
  },
  {
    topic: 'Higher-Order Functions',
    q: 'Which array method returns a NEW array of transformed elements?',
    options: ['forEach()', 'filter()', 'map()', 'reduce()'],
    answer: 2,
    explanation: '`map()` creates and returns a new array where each element is the result of calling the callback on each original element.'
  },
  {
    topic: 'DOM',
    q: 'Which method returns ALL elements matching a CSS selector?',
    options: ['getElementById()', 'querySelector()', 'querySelectorAll()', 'getElementsById()'],
    answer: 2,
    explanation: '`querySelectorAll()` returns a NodeList of ALL matching elements, while `querySelector()` returns only the first.'
  },
  {
    topic: 'Events',
    q: 'What is "Event Delegation"?',
    options: [
      'Removing an event listener',
      'Listening on a parent element to handle events from its children',
      'Preventing an event from firing',
      'Adding multiple listeners to one element'
    ],
    answer: 1,
    explanation: 'Event delegation attaches one listener to a parent. When a child fires an event, it bubbles up and the parent handles it — efficient for dynamic lists.'
  },
  {
    topic: 'Async JS',
    q: 'Which Promise method runs when a Promise is FULFILLED?',
    options: ['.catch()', '.finally()', '.then()', '.resolve()'],
    answer: 2,
    explanation: '`.then()` is called when a Promise resolves successfully. `.catch()` handles rejections and `.finally()` runs in both cases.'
  },
  {
    topic: 'JSON',
    q: 'What does JSON.stringify() do?',
    options: [
      'Parses a JSON string into a JS object',
      'Converts a JS value into a JSON string',
      'Sends data to a server',
      'Validates JSON format'
    ],
    answer: 1,
    explanation: '`JSON.stringify()` serialises a JavaScript value into a JSON-formatted string. The reverse is `JSON.parse()`.'
  },
  {
    topic: 'BOM',
    q: 'Which BOM method stores a key-value pair persistently in the browser?',
    options: ['sessionStorage.setItem()', 'localStorage.setItem()', 'window.store()', 'document.save()'],
    answer: 1,
    explanation: '`localStorage.setItem()` persists data with no expiry. `sessionStorage` clears when the tab is closed.'
  }
];

// LECTURE 35–40 · Async — simulate loading questions with a Promise
function loadQuizQuestions() {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      // LECTURE 19–22 · Deep copy of quiz bank so original isn't mutated
      const copy = JSON.parse(JSON.stringify(QUIZ_BANK));
      // LECTURE 17–18 · sort() to shuffle
      copy.sort(() => Math.random() - 0.5);
      resolve(copy.slice(0, 10));
    }, 300); // simulated async delay (Lec 35–40)
  });
}

document.getElementById('startQuizBtn').addEventListener('click', () => {
  document.getElementById('quizStart').classList.add('hidden');
  document.getElementById('quizGame').classList.remove('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  // Re-enable save button for new attempt
  const saveBtn = document.getElementById('saveScoreBtn');
  saveBtn.disabled = false;
  saveBtn.textContent = '🏅 Save Score';

  loadQuizQuestions()
    .then(questions => {
      quizState.questions = questions;
      quizState.current   = 0;
      quizState.score     = 0;
      quizState.answered  = false;
      renderQuestion();
    })
    .catch(err => console.warn('Quiz load error:', err));
});

function renderQuestion() {
  const { questions, current } = quizState;
  const total   = questions.length;
  const q       = questions[current];

  document.getElementById('qNum').textContent       = current + 1;
  document.getElementById('qTotal').textContent     = total;
  document.getElementById('qTopic').textContent     = q.topic;
  document.getElementById('questionText').textContent = q.q;
  document.getElementById('quizScore').textContent  = `Score: ${quizState.score}`;
  document.getElementById('quizFeedback').className = 'quiz-feedback hidden';
  document.getElementById('nextBtn').classList.add('hidden');

  // Progress bar
  const pct = ((current) / total) * 100;
  document.getElementById('quizProgress').style.width = `${pct}%`;

  // LECTURE 17–18 · map() renders option buttons
  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = '';
  q.options.map((opt, i) => {
    const btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(i));
    grid.appendChild(btn);
    return btn;
  });

  quizState.answered = false;
  startQuestionTimer();
}

/* ─── Per-question countdown timer (15 seconds) ─── */
const QUESTION_TIME = 15;
const ARC_CIRCUMFERENCE = 113; // 2 * π * 18 ≈ 113

function startQuestionTimer() {
  stopQuestionTimer(); // clear any previous interval
  quizState.timeLeft = QUESTION_TIME;
  updateTimerArc();

  quizState.timerInterval = window.setInterval(() => {
    quizState.timeLeft--;
    updateTimerArc();
    if (quizState.timeLeft <= 0) {
      stopQuestionTimer();
      if (!quizState.answered) {
        // Time's up — treat as wrong answer
        handleAnswer(-1); // -1 won't match any option index
      }
    }
  }, 1000);
}

function stopQuestionTimer() {
  if (quizState.timerInterval) {
    window.clearInterval(quizState.timerInterval);
    quizState.timerInterval = null;
  }
}

function updateTimerArc() {
  const arc     = document.getElementById('timerArc');
  const counter = document.getElementById('quizTimerCount');
  if (!arc || !counter) return;

  const fraction = quizState.timeLeft / QUESTION_TIME;
  const offset   = ARC_CIRCUMFERENCE * (1 - fraction);
  arc.style.strokeDashoffset = offset;

  // Turn red when 5 seconds or fewer remain
  if (quizState.timeLeft <= 5) {
    arc.classList.add('urgent');
  } else {
    arc.classList.remove('urgent');
  }
  counter.textContent = quizState.timeLeft;
}

function handleAnswer(chosen) {
  if (quizState.answered) return;
  quizState.answered = true;
  stopQuestionTimer();

  const q        = quizState.questions[quizState.current];
  const correct  = chosen === q.answer;

  // Highlight all options
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    if (i === chosen && !correct) btn.classList.add('wrong');
  });

  // Feedback
  const fb = document.getElementById('quizFeedback');
  if (chosen === -1) {
    // Time ran out
    fb.textContent = `⏰ Time's up! ${q.explanation}`;
    fb.className   = 'quiz-feedback wrong-fb';
  } else if (correct) {
    quizState.score++;
    fb.textContent = `✅ Correct! ${q.explanation}`;
    fb.className   = 'quiz-feedback correct-fb';
  } else {
    fb.textContent = `❌ ${q.explanation}`;
    fb.className   = 'quiz-feedback wrong-fb';
  }

  document.getElementById('quizScore').textContent = `Score: ${quizState.score}`;
  document.getElementById('nextBtn').classList.remove('hidden');
}

document.getElementById('nextBtn').addEventListener('click', () => {
  quizState.current++;
  if (quizState.current < quizState.questions.length) {
    renderQuestion();
  } else {
    showQuizResult();
  }
});

function showQuizResult() {
  stopQuestionTimer();
  document.getElementById('quizGame').classList.add('hidden');
  const result = document.getElementById('quizResult');
  result.classList.remove('hidden');

  const score = quizState.score;
  const total = quizState.questions.length;

  // Update best score
  if (appStats.bestQuizScore === null || score > appStats.bestQuizScore) {
    appStats.bestQuizScore = score;
  }

  const emoji = score >= 9 ? '🏆' : score >= 7 ? '🌟' : score >= 5 ? '😊' : '📖';
  const title = score >= 9 ? 'Outstanding!' : score >= 7 ? 'Great Job!' : score >= 5 ? 'Good Effort!' : 'Keep Studying!';
  const msg   = score >= 9 ? 'You nailed it! Full marks almost.' :
                score >= 7 ? 'Solid understanding of JavaScript.' :
                score >= 5 ? 'Getting there — review the tricky topics.' :
                             'Review your notes and try again!';

  document.getElementById('resultEmoji').textContent = emoji;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultMsg').textContent   = msg;
  document.getElementById('finalScore').textContent  = score;
  document.getElementById('finalTotal').textContent  = total;
  document.getElementById('playerName').value        = '';

  logActivity(`🧠 Quiz done — ${score}/${total}`);
  persistData('quiz');
  renderLeaderboard();
}

document.getElementById('retryBtn').addEventListener('click', () => {
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizStart').classList.remove('hidden');
});

/* ═══════════════════════════════════════════
   🏆  LEADERBOARD
═══════════════════════════════════════════ */

document.getElementById('saveScoreBtn').addEventListener('click', () => {
  const name  = document.getElementById('playerName').value.trim() || 'Anonymous';
  const score = quizState.score;
  const total = quizState.questions.length;
  const date  = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  leaderboard.push({ name, score, total, date });

  // Sort by score descending, keep top 20
  leaderboard.sort((a, b) => b.score - a.score);
  if (leaderboard.length > 20) leaderboard.length = 20;

  persistData('leaderboard');
  renderLeaderboard();
  showToast(`Score saved for ${name}!`);
  document.getElementById('saveScoreBtn').disabled = true;
  document.getElementById('saveScoreBtn').textContent = '✅ Saved';
});

document.getElementById('clearLbBtn').addEventListener('click', () => {
  if (!window.confirm('Clear the entire leaderboard?')) return;
  leaderboard = [];
  persistData('clear leaderboard');
  renderLeaderboard();
  showToast('Leaderboard cleared.');
});

function renderLeaderboard() {
  const list = document.getElementById('lbList');
  list.innerHTML = '';

  if (leaderboard.length === 0) {
    list.innerHTML = '<li class="empty-msg">No scores yet — finish a quiz!</li>';
    return;
  }

  const medals = ['gold', 'silver', 'bronze'];
  const medalEmoji = ['🥇', '🥈', '🥉'];

  leaderboard.forEach((entry, i) => {
    const li = document.createElement('li');
    const rankClass = medals[i] || '';
    const rankLabel = i < 3 ? medalEmoji[i] : `#${i + 1}`;
    li.innerHTML = `
      <span class="lb-rank ${rankClass}">${rankLabel}</span>
      <span class="lb-name">${entry.name}</span>
      <span class="lb-score">${entry.score}/${entry.total}</span>
      <span class="lb-date">${entry.date}</span>
    `;
    list.appendChild(li);
  });
}

/* ═══════════════════════════════════════════
   📊  PROGRESS SECTION
   Demonstrates: reduce(), DOM write, JSON export.
═══════════════════════════════════════════ */

function updateProgressSection() {
  const total   = tasks.length;
  const done    = tasks.filter(t => t.done).length;   // filter (Lec 17–18)
  const pct     = total > 0 ? Math.round((done / total) * 100) : 0;

  // Write to DOM (Lec 23–26)
  document.getElementById('pTotalTasks').textContent = total;
  document.getElementById('pDoneTasks').textContent  = done;
  document.getElementById('pSessions').textContent   = appStats.totalSessions;
  document.getElementById('pCards').textContent      = cards.length;
  document.getElementById('pNotes').textContent      = notes.length;
  document.getElementById('pQuizBest').textContent   =
    appStats.bestQuizScore !== null ? `${appStats.bestQuizScore}/10` : '—';

  document.getElementById('taskProgressBar').style.width = `${pct}%`;
  document.getElementById('taskProgressPct').textContent = `${pct}%`;
}

// LECTURE 31–34 · BOM — navigator & JSON export
document.getElementById('exportBtn').addEventListener('click', () => {
  // LECTURE 19–22 · JSON.stringify with formatting (Lec 19–22)
  const data = JSON.stringify({ tasks, cards, notes, sessions, appStats }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'studybuddy-data.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported as JSON!');
  logActivity('📤 Data exported');
});

document.getElementById('clearAllBtn').addEventListener('click', () => {
  const ok = window.confirm('⚠️ This will delete ALL your data. Are you sure?');
  if (!ok) return;
  tasks    = [];
  cards    = [];
  notes    = [];
  sessions = [];
  leaderboard = [];
  appStats.totalSessions = 0;
  appStats.bestQuizScore = null;
  localStorage.clear();
  renderAll();
  showToast('All data cleared.');
});

document.getElementById('clearLogBtn').addEventListener('click', () => {
  document.getElementById('activityLog').innerHTML = '<li class="empty-msg">No activity yet.</li>';
});

/* ─────────────────────────────────────────────
   LECTURE 9–12 · Recursive Function
   Recursively counts total characters across
   all tasks (demonstrates recursion concept).
───────────────────────────────────────────── */
function totalChars(arr, index = 0) {
  // Base case (Lec 9–12)
  if (index >= arr.length) return 0;
  // Recursive case
  return arr[index].text.length + totalChars(arr, index + 1);
}

/* ─────────────────────────────────────────────
   Hero Stats & Activity Log
───────────────────────────────────────────── */
function updateHeroStats() {
  document.getElementById('statTasks').textContent    = tasks.length;
  document.getElementById('statCards').textContent    = cards.length;
  document.getElementById('statNotes').textContent    = notes.length;
  document.getElementById('statSessions').textContent = appStats.totalSessions;
}

// LECTURE 9–12 · Variable-length argument simulation via rest params
function logActivity(message) {
  const log  = document.getElementById('activityLog');
  const time = new Date().toLocaleTimeString();
  const li   = document.createElement('li');
  li.textContent = `[${time}] ${message}`;

  // Remove placeholder if present
  const placeholder = log.querySelector('.empty-msg');
  if (placeholder) placeholder.remove();  // remove node (Lec 23–26)

  log.insertBefore(li, log.firstChild);   // prepend node (Lec 23–26)
  if (log.children.length > 30) log.removeChild(log.lastChild);
}

/* ─────────────────────────────────────────────
   LECTURE 19–22 · Deep vs Shallow Copy Demo
   (logged to console for reference)
───────────────────────────────────────────── */
function demonstrateCopies() {
  const original  = { name: 'Study Buddy', settings: { dark: true } };

  // Shallow copy — nested objects are still references
  const shallow   = Object.assign({}, original);
  shallow.settings.dark = false; // mutates original.settings too!

  // Deep copy — fully independent
  const deep      = JSON.parse(JSON.stringify(original));
  deep.settings.dark = true; // does NOT affect original

  console.log('Original after shallow mutation:', original.settings.dark); // false
  console.log('Deep copy settings:', deep.settings.dark);                  // true
  console.warn('Shallow copy shares nested references!');                   // console.warn (Lec 8)
}

/* ─────────────────────────────────────────────
   LECTURE 13–16 · Function Declaration vs Expression
───────────────────────────────────────────── */

// Function DECLARATION — hoisted (Lec 13–16)
function renderAll() {
  renderTasks();
  renderCards();
  renderNotes();
  updateFcStats();
  updateHeroStats();
  updateProgressSection();
  updateTimerDisplay();
  renderLeaderboard();
}

// Function EXPRESSION — not hoisted (Lec 13–16)
const initTheme = function () {
  const saved = localStorage.getItem('sb_theme');
  if (saved === 'light') {
    document.body.classList.add('light-theme');
    isDarkMode = false;
    themeToggle.textContent = '☀️';
  }
};

/* ─────────────────────────────────────────────
   INITIALISATION — runs on page load
───────────────────────────────────────────── */
(function init() {
  // IIFE — Immediately Invoked Function Expression (Lec 13–16)
  loadFromStorage();   // BOM localStorage (Lec 31–34)
  initTheme();
  demonstrateCopies(); // runs deep/shallow copy demo in console (Lec 19–22)
  renderAll();

  // console methods demo (Lec 5–8)
  console.log('📚 Study Buddy initialised!');
  console.log('Tasks loaded:', tasks.length);
  console.table(tasks.slice(0, 3));
  console.warn('This is a demo console.warn — Lecture 8');
  console.error('This is a demo console.error — Lecture 8');
})();