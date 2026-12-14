// ===============================
// Placement Preparation Dashboard
// JavaScript Logic
// ===============================


// ---------- DSA QUESTIONS DATA ----------

const dsaQuestions = [
  {
    id: 1,
    title: "Find the largest element in an array",
    topic: "Arrays",
    difficulty: "Easy"
  },
  {
    id: 2,
    title: "Reverse an array",
    topic: "Arrays",
    difficulty: "Easy"
  },
  {
    id: 3,
    title: "Find duplicate elements in an array",
    topic: "Arrays",
    difficulty: "Medium"
  },
  {
    id: 4,
    title: "Reverse a string",
    topic: "Strings",
    difficulty: "Easy"
  },
  {
    id: 5,
    title: "Check if a string is palindrome",
    topic: "Strings",
    difficulty: "Easy"
  },
  {
    id: 6,
    title: "Find first non-repeating character",
    topic: "Strings",
    difficulty: "Medium"
  },
  {
    id: 7,
    title: "Implement stack using array",
    topic: "Stack",
    difficulty: "Easy"
  },
  {
    id: 8,
    title: "Check balanced parentheses",
    topic: "Stack",
    difficulty: "Medium"
  },
  {
    id: 9,
    title: "Implement queue using array",
    topic: "Queue",
    difficulty: "Easy"
  },
  {
    id: 10,
    title: "Binary search in sorted array",
    topic: "Searching",
    difficulty: "Easy"
  },
  {
    id: 11,
    title: "Bubble sort implementation",
    topic: "Sorting",
    difficulty: "Easy"
  },
  {
    id: 12,
    title: "Merge sort implementation",
    topic: "Sorting",
    difficulty: "Medium"
  },
  {
    id: 13,
    title: "Find factorial using recursion",
    topic: "Recursion",
    difficulty: "Easy"
  },
  {
    id: 14,
    title: "Fibonacci series using recursion",
    topic: "Recursion",
    difficulty: "Easy"
  },
  {
    id: 15,
    title: "Two sum problem",
    topic: "Hashing",
    difficulty: "Medium"
  },
  {
    id: 16,
    title: "Find height of binary tree",
    topic: "Trees",
    difficulty: "Medium"
  },
  {
    id: 17,
    title: "Breadth First Search",
    topic: "Graphs",
    difficulty: "Medium"
  },
  {
    id: 18,
    title: "Depth First Search",
    topic: "Graphs",
    difficulty: "Medium"
  },
  {
    id: 19,
    title: "0/1 Knapsack Problem",
    topic: "Dynamic Programming",
    difficulty: "Hard"
  },
  {
    id: 20,
    title: "Longest Common Subsequence",
    topic: "Dynamic Programming",
    difficulty: "Hard"
  }
];


// ---------- SELECT HTML ELEMENTS ----------

const totalQuestionsEl = document.getElementById("totalQuestions");
const solvedQuestionsEl = document.getElementById("solvedQuestions");
const pendingQuestionsEl = document.getElementById("pendingQuestions");
const progressPercentEl = document.getElementById("progressPercent");
const progressBarEl = document.getElementById("progressBar");

const questionsListEl = document.getElementById("questionsList");
const searchInputEl = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-buttons button");

const goalInputEl = document.getElementById("goalInput");
const addGoalBtn = document.getElementById("addGoalBtn");
const goalsListEl = document.getElementById("goalsList");

const noteInputEl = document.getElementById("noteInput");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const notesListEl = document.getElementById("notesList");

const quoteTextEl = document.getElementById("quoteText");
const newQuoteBtn = document.getElementById("newQuoteBtn");

const themeToggleBtn = document.getElementById("themeToggle");


// ---------- GET DATA FROM LOCALSTORAGE ----------

let solvedQuestions = JSON.parse(localStorage.getItem("solvedQuestions")) || [];
let goals = JSON.parse(localStorage.getItem("goals")) || [];
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let currentFilter = "all";


// ---------- RENDER DSA QUESTIONS ----------

function renderQuestions() {
  const searchText = searchInputEl.value.toLowerCase();

  questionsListEl.innerHTML = "";

  let filteredQuestions = dsaQuestions.filter((question) => {
    const matchesSearch =
      question.title.toLowerCase().includes(searchText) ||
      question.topic.toLowerCase().includes(searchText) ||
      question.difficulty.toLowerCase().includes(searchText);

    const isSolved = solvedQuestions.includes(question.id);

    if (currentFilter === "all") {
      return matchesSearch;
    }

    if (currentFilter === "solved") {
      return matchesSearch && isSolved;
    }

    if (currentFilter === "unsolved") {
      return matchesSearch && !isSolved;
    }

    return matchesSearch && question.difficulty === currentFilter;
  });

  if (filteredQuestions.length === 0) {
    questionsListEl.innerHTML = "<p>No questions found.</p>";
    return;
  }

  filteredQuestions.forEach((question) => {
    const isSolved = solvedQuestions.includes(question.id);

    const questionDiv = document.createElement("div");
    questionDiv.className = "question-item";

    questionDiv.innerHTML = `
      <div class="question-info">
        <h4>${question.title}</h4>
        <span>${question.topic}</span>
        <span>${question.difficulty}</span>
      </div>

      <label>
        <input 
          type="checkbox" 
          ${isSolved ? "checked" : ""} 
          onchange="toggleSolved(${question.id})"
        />
        Solved
      </label>
    `;

    questionsListEl.appendChild(questionDiv);
  });
}


// ---------- TOGGLE SOLVED STATUS ----------

function toggleSolved(questionId) {
  if (solvedQuestions.includes(questionId)) {
    solvedQuestions = solvedQuestions.filter((id) => id !== questionId);
  } else {
    solvedQuestions.push(questionId);
  }

  localStorage.setItem("solvedQuestions", JSON.stringify(solvedQuestions));

  updateDashboard();
  renderQuestions();
}


// ---------- UPDATE DASHBOARD NUMBERS ----------

function updateDashboard() {
  const total = dsaQuestions.length;
  const solved = solvedQuestions.length;
  const pending = total - solved;
  const progress = Math.round((solved / total) * 100);

  totalQuestionsEl.textContent = total;
  solvedQuestionsEl.textContent = solved;
  pendingQuestionsEl.textContent = pending;
  progressPercentEl.textContent = `${progress}%`;

  progressBarEl.style.width = `${progress}%`;
}


// ---------- SEARCH QUESTIONS ----------

searchInputEl.addEventListener("input", () => {
  renderQuestions();
});


// ---------- FILTER QUESTIONS ----------

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.getAttribute("data-filter");
    renderQuestions();
  });
});


// ---------- STUDY GOALS ----------

function renderGoals() {
  goalsListEl.innerHTML = "";

  if (goals.length === 0) {
    goalsListEl.innerHTML = "<li>No goals added yet.</li>";
    return;
  }

  goals.forEach((goal, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${goal.completed ? "completed" : ""}">
        ${goal.text}
      </span>

      <div>
        <button onclick="toggleGoal(${index})">
          ${goal.completed ? "Undo" : "Done"}
        </button>

        <button class="delete-btn" onclick="deleteGoal(${index})">
          Delete
        </button>
      </div>
    `;

    goalsListEl.appendChild(li);
  });
}

function addGoal() {
  const goalText = goalInputEl.value.trim();

  if (goalText === "") {
    alert("Please enter a study goal.");
    return;
  }

  goals.push({
    text: goalText,
    completed: false
  });

  localStorage.setItem("goals", JSON.stringify(goals));

  goalInputEl.value = "";
  renderGoals();
}

function toggleGoal(index) {
  goals[index].completed = !goals[index].completed;

  localStorage.setItem("goals", JSON.stringify(goals));

  renderGoals();
}

function deleteGoal(index) {
  goals.splice(index, 1);

  localStorage.setItem("goals", JSON.stringify(goals));

  renderGoals();
}

addGoalBtn.addEventListener("click", addGoal);


// ---------- NOTES SECTION ----------

function renderNotes() {
  notesListEl.innerHTML = "";

  if (notes.length === 0) {
    notesListEl.innerHTML = "<li>No notes added yet.</li>";
    return;
  }

  notes.forEach((note, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${note}</span>

      <button class="delete-btn" onclick="deleteNote(${index})">
        Delete
      </button>
    `;

    notesListEl.appendChild(li);
  });
}

function saveNote() {
  const noteText = noteInputEl.value.trim();

  if (noteText === "") {
    alert("Please write a note first.");
    return;
  }

  notes.push(noteText);

  localStorage.setItem("notes", JSON.stringify(notes));

  noteInputEl.value = "";
  renderNotes();
}

function deleteNote(index) {
  notes.splice(index, 1);

  localStorage.setItem("notes", JSON.stringify(notes));

  renderNotes();
}

saveNoteBtn.addEventListener("click", saveNote);


// ---------- MOTIVATIONAL QUOTE API ----------

async function getMotivationalQuote() {
  quoteTextEl.textContent = "Loading quote...";

  try {
    const response = await fetch("https://api.quotable.io/random");

    if (!response.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await response.json();

    quoteTextEl.textContent = `"${data.content}" — ${data.author}`;
  } catch (error) {
    quoteTextEl.textContent =
      "Success is the sum of small efforts repeated day after day.";
  }
}

newQuoteBtn.addEventListener("click", getMotivationalQuote);


// ---------- DARK MODE ----------

function loadTheme() {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggleBtn.textContent = "Light Mode";
  } else {
    document.body.classList.remove("dark");
    themeToggleBtn.textContent = "Dark Mode";
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeToggleBtn.textContent = "Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    themeToggleBtn.textContent = "Dark Mode";
  }
}

themeToggleBtn.addEventListener("click", toggleTheme);


// ---------- INITIAL FUNCTION CALLS ----------

updateDashboard();
renderQuestions();
renderGoals();
renderNotes();
loadTheme();
getMotivationalQuote();