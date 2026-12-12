// The name our tasks are saved under in localStorage
const STORAGE_KEY = "todo-app-tasks";

// The list of tasks, starting with any saved earlier. Each task looks like:
// { id: 1, text: "Buy milk", completed: false }
const tasks = loadTasks();

// Used to give each new task its own id. Starts one above the highest saved id.
let nextTaskId = Math.max(0, ...tasks.map((task) => task.id)) + 1;

// Which tasks to show: "all", "active" or "completed"
let currentFilter = "all";

// The parts of the page we need to work with
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const filterButtons = document.querySelectorAll(".filters button");

// Reads the saved tasks from localStorage. Returns an empty list if there are none.
function loadTasks() {
  try {
    // localStorage only holds text, so JSON.parse turns it back into an array
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch (error) {
    // The saved text was damaged or storage is blocked, so start fresh
    console.warn("Could not load saved tasks:", error);
    return [];
  }
}

// Saves the tasks array to localStorage, replacing what was saved before.
function saveTasks() {
  try {
    // JSON.stringify turns the array into text
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    // Storage is full or blocked. The app still works until the page is closed.
    console.warn("Could not save tasks:", error);
  }
}

// Adds a new task to the tasks array.
function addTask(text) {
  tasks.push({ id: nextTaskId, text: text, completed: false });
  nextTaskId += 1;
  saveTasks();
}

// Switches a task between complete and incomplete.
function toggleTask(id) {
  const task = tasks.find((task) => task.id === id);
  // "!" means "not", so true becomes false and false becomes true
  task.completed = !task.completed;
  saveTasks();
}

// Removes a task from the tasks array.
function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);
  // splice(index, 1) removes one item at that position
  tasks.splice(index, 1);
  saveTasks();
}

// Returns only the tasks that match the current filter.
// filter() makes a new array, so the tasks array itself is not changed.
function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }
  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }
  return tasks;
}

// Builds the <li> for one task: a checkbox, the task text and a Delete button.
function createTaskElement(task) {
  const listItem = document.createElement("li");
  if (task.completed) {
    listItem.classList.add("completed"); // style.css crosses these out
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = `task-${task.id}`;
  checkbox.checked = task.completed;
  checkbox.addEventListener("change", () => handleTaskToggle(task.id));

  const taskText = document.createElement("span");
  taskText.className = "task-text";
  // textContent shows the text exactly as typed, never as HTML
  taskText.textContent = task.text;

  // Putting both inside a <label> makes the text clickable too
  const label = document.createElement("label");
  label.className = "task-label";
  label.append(checkbox, taskText);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.textContent = "Delete";
  // Screen readers announce which task this button deletes
  deleteButton.setAttribute("aria-label", `Delete ${task.text}`);
  deleteButton.addEventListener("click", () => handleTaskDelete(task.id));

  listItem.append(label, deleteButton);
  return listItem;
}

// Clears the list on the page and redraws the tasks that match the filter.
function renderTasks() {
  taskList.innerHTML = "";

  for (const task of getVisibleTasks()) {
    taskList.appendChild(createTaskElement(task));
  }
}

// Runs when a task's checkbox is ticked or unticked.
function handleTaskToggle(id) {
  toggleTask(id);
  renderTasks();

  // Redrawing replaced the checkbox, so put the keyboard focus on the new one
  const checkbox = document.getElementById(`task-${id}`);
  if (checkbox) {
    checkbox.focus();
  } else {
    // The filter now hides this task, so focus the current filter button
    document.querySelector('.filters [aria-pressed="true"]').focus();
  }
}

// Runs when a filter button is clicked.
function handleFilterClick(event) {
  const clickedButton = event.currentTarget;
  // dataset.filter reads the data-filter value from index.html
  currentFilter = clickedButton.dataset.filter;

  // Mark only the clicked button as pressed
  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", button === clickedButton);
  }

  renderTasks();
}

// Runs when the form is submitted (Add button or Enter key).
function handleFormSubmit(event) {
  // Stop the browser's default behavior, which is to reload the page
  event.preventDefault();

  // trim() removes spaces from the start and end
  const text = taskInput.value.trim();

  // Only add the task if something was actually typed
  if (text !== "") {
    addTask(text);
    renderTasks();
  }

  // Empty the box and put the cursor back, ready for the next task
  taskInput.value = "";
  taskInput.focus();
}

// Runs when a task's Delete button is clicked.
function handleTaskDelete(id) {
  deleteTask(id);
  renderTasks();

  // The clicked button is gone, so move the keyboard focus to the input box
  taskInput.focus();
}

taskForm.addEventListener("submit", handleFormSubmit);

for (const button of filterButtons) {
  button.addEventListener("click", handleFilterClick);
}

// Show any saved tasks as soon as the page opens
renderTasks();
