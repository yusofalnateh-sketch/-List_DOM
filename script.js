let tasks = [];
let idCounter = 1;

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const list = document.getElementById("list");
const count = document.getElementById("count");
const msg = document.getElementById("msg");

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    taskInput.value = "";
    return;
  }

  tasks.push({ id: idCounter, name: text });
  idCounter++;
  taskInput.value = "";
  renderList();
}

function removeTask(id) {
  const nextTasks = [];
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      nextTasks.push(tasks[i]);
    }
  }
  tasks = nextTasks;
  renderList();
}

function renderList() {
  const filter = searchInput.value.trim().toLowerCase();
  list.innerHTML = "";

  let shown = 0;

  for (let i = 0; i < tasks.length; i++) {
    const item = tasks[i];
    if (filter !== "" && !item.name.toLowerCase().includes(filter)) {
      continue;
    }

    shown++;

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = item.name;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "del-btn";
    delBtn.addEventListener("click", function () {
      removeTask(item.id);
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
  }

  count.textContent = tasks.length + (tasks.length === 1 ? " item" : " items");

  if (tasks.length === 0) {
    msg.textContent = "List is empty.";
  } else if (shown === 0) {
    msg.textContent = "No match.";
  } else {
    msg.textContent = "";
  }
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

searchInput.addEventListener("input", renderList);

renderList();