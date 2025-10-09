"use strict";

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".close-modal");
const btnOpenModal = document.querySelector(".show-modal");
const newNote = document.getElementById("new-note");
const addTaskBtn = document.querySelector(".add-task");
const todoList = document.querySelector(".todo-list");
const empty = document.querySelector(".empty");

const modalTitle = modal.querySelector("h1");
let editMode = false;
let editTaskId = null;

// Modal Functions
const openModal = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

// Task Functions
const renderTask = function () {
  //   console.log("Rendering tasks");
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  todoList.innerHTML = "";

  if (tasks.length > 0) {
    empty.classList.add("hidden");
    todoList.classList.remove("hidden");

    tasks.forEach((task) => {
      const taskHTML = `
        <div class="task-item ${task.completed ? "completed" : ""}" data-id="${
        task.id
      }">
            <div class="task-left">
                <input type="checkbox" id="task-${task.id}" ${
        task.completed ? "checked" : ""
      }>
                <label for="task-${task.id}" class="task-text">${
        task.text
      }</label>
            </div>
            <div class="task-actions">
                <i id="edit-${task.id}" class="fa fa-pencil edit"></i>
                <i id="delete-${task.id}" class="fa fa-trash delete"></i>
            </div>
        </div>
        <hr class="task-separator">
      `;

      todoList.insertAdjacentHTML("beforeend", taskHTML);
    });
  } else {
    empty.classList.remove("hidden");
    todoList.classList.add("hidden");
  }
};

// Add Task
const addTask = function () {
  //   console.log("Add task button clicked");
  const taskText = newNote.value.trim();
  if (taskText === "") return;

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  if (editMode && editTaskId !== null) {
    const taskToEdit = tasks.find((task) => task.id === editTaskId);
    if (taskToEdit) {
      taskToEdit.text = taskText;
    }
  } else {
    // add new task
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(newTask);
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  newNote.value = "";
  renderTask();
  closeModal();

  editMode = false;
  editTaskId = null;
  modalTitle.textContent = "NEW NOTE";
  addTaskBtn.textContent = "APPLY";
};

// Delete Task
const deleteTask = function (id) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const updatedTasks = tasks.filter((task) => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  renderTask();
};

// Edit Task
const editTask = function (id) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const taskToEdit = tasks.find((task) => task.id === id);
  if (taskToEdit) {
    editMode = true;
    editTaskId = id;
    modalTitle.textContent = "EDIT NOTE";
    addTaskBtn.textContent = "UPDATE";
    newNote.value = taskToEdit.text;
    openModal();
  }
};

// Add Checkbox
const toggleTask = function (id) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const taskToToggle = tasks.find((task) => task.id === id);
  if (taskToToggle) {
    taskToToggle.completed = !taskToToggle.completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTask();
  }
};

// Event Listeners
btnOpenModal.addEventListener("click", openModal);

btnCloseModal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

addTaskBtn.addEventListener("click", addTask);

todoList.addEventListener("click", function (e) {
  const id = parseInt(e.target.id.split("-")[1], 10);
  if (e.target.classList.contains("delete")) deleteTask(id);
  else if (e.target.classList.contains("edit")) editTask(id);
  else if (e.target.type === "checkbox") toggleTask(id);
});

document.addEventListener("DOMContentLoaded", renderTask);
