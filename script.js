let tasks = [];

document.getElementById("addTaskBtn").addEventListener("click", function () {
  let taskInput = document.getElementById("taskInput").value;

  if (taskInput) {
    tasks.push(taskInput).value = "";

    displayTasks();
  }
});

function displayTasks() {
  let taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.classList.add(
      "list-group-item",
      "d-flex",
      "justify-content-between",
      "align-items-center",
    );

    li.innerHTML = `${task} <button class="btn btn-danger btn-sm" onclick="removeTask(${index})"></button>`;

    taskList.appendChild(li);
  });
}

function removeTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}

document.getElementById("clearTaskBtn").addEventListener("click", function () {
  tasks = [];
  displayTasks();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    console.log("Enter key was pressed");
  }
});

const choices = [];

let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addTaskBtn");
let list = document.getElementById("taskList");

function addTask() {
  if (input.value !== "") {
    tasks.push(input.value);
    input.value = "";
    input.focus();
    displayTasks();
  }
}

// addBtn.onclick = addTask

input.onkeydown = function (event) {
  if (event.key === "Enter") {
    addTask();
  }
};

