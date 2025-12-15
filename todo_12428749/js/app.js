// File: js/app.js
// Student: يهاء محمد سليمان دار شامي (12428749)
// This file is intentionally incomplete.
// Your task is to implement the required behaviour using JavaScript and the Fetch API.

/*
  API ENDPOINTS (already implemented on the server):

  Base URL:
    http://portal.almasar101.com/assignment/api

  1) Add task  (POST)
     add.php?stdid=STUDENT_ID&key=API_KEY
     Body (JSON): { "title": "Task title" }

  2) Get tasks (GET)
     get.php?stdid=STUDENT_ID&key=API_KEY

  3) Delete task (GET or DELETE)
     delete.php?stdid=STUDENT_ID&key=API_KEY&id=TASK_ID
*/

// Configuration (DO NOT CHANGE)
const STUDENT_ID = "12428749";
const API_KEY = "nYs43u5f1oGK9";
const API_BASE = "https://portal.almasar101.com/assignment/api";

// DOM elements (DO NOT CHANGE IDs)
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const statusDiv = document.getElementById("status");
const list = document.getElementById("task-list");

// Status helper
function setStatus(message, isError = false) {
  if (!statusDiv) return;
  statusDiv.textContent = message || "";
  statusDiv.style.color = isError ? "#d9363e" : "#666666";
}

document.addEventListener("DOMContentLoaded", async function () {
  setStatus("Loading tasks...");

  try {
    const url =
      API_BASE +
      "/get.php?stdid=" +
      encodeURIComponent(STUDENT_ID) +
      "&key=" +
      encodeURIComponent(API_KEY);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to load tasks");
    }

    const data = await response.json();

    if (data.tasks && Array.isArray(data.tasks)) {
      list.innerHTML = "";
      data.tasks.forEach(function (task) {
        renderTask(task);
      });
      setStatus("");
    } else {
      setStatus("No tasks found");
    }
  } catch (err) {
    console.error(err);
    setStatus("Error loading tasks", true);
  }
});

if (form) {
  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const title = input.value.trim();
    if (!title) return;

    setStatus("Adding task...");

    try {
      const url =
        API_BASE +
        "/add.php?stdid=" +
        encodeURIComponent(STUDENT_ID) +
        "&key=" +
        encodeURIComponent(API_KEY);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: title }),
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const data = await response.json();

      if (data.success && data.task) {
        renderTask(data.task);
        input.value = "";
        setStatus("Task added successfully");
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error adding task", true);
    }
  });
}

function renderTask(task) {
  const li = document.createElement("li");
  li.className = "task-item";

  const span = document.createElement("span");
  span.className = "task-title";
  span.textContent = task.title;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "task-actions";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "task-delete";
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", async function () {
    if (!confirm("Delete this task?")) return;

    setStatus("Deleting task...");

    try {
      const url =
        API_BASE +
        "/delete.php?stdid=" +
        encodeURIComponent(STUDENT_ID) +
        "&key=" +
        encodeURIComponent(API_KEY) +
        "&id=" +
        encodeURIComponent(task.id);

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      const data = await response.json();

      if (data.success) {
        li.remove();
        setStatus("Task deleted");
      } else {
        throw new Error("Delete failed");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error deleting task", true);
    }
  });

  actionsDiv.appendChild(deleteBtn);
  li.appendChild(span);
  li.appendChild(actionsDiv);
  list.appendChild(li);
}
