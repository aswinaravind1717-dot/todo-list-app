/* ================= DOM SELECTION ================= */
const taskInput = document.querySelector("#taskinput");
const addBtn = document.querySelector("#addbtn");
const resetBtn = document.querySelector("#resetbtn");

const finishtaskList = document.querySelector(
  "#finishtasklist",
);

const activeSection = document.querySelector(
  "#activesection",
);
const finishedSection = document.querySelector(
  "#finishedsection",
);
const taskList = document.querySelector("#tasklist");

const count = document.querySelector("#count");
const totalCount = document.querySelector("#totalcount");
const activeCount = document.querySelector("#activecount");
const finishedCount = document.querySelector(
  "#finishedcount",
);

/* ================= Intialization of array ================= */
let taskArray = [];
let finishedArray = [];

/* ================= run on page load ================= */
function init() {
  loadData();
  renderTasks();
  renderFinishedTasks();
  taskCount();
}

init();

/* ================= EVENT LISTENERS ================= */
addBtn.addEventListener("click", outputHandler);
resetBtn.addEventListener("click", resetAll);

taskInput.addEventListener("keydown", (event) => {
  if (event.key == "Enter") outputHandler();
});

/* ================= CORE FUNCTIONS ================= */

function outputHandler() {
  let newTask = getInput().trim();
  taskInput.value = "";
  if (!validateInput(newTask)) return;
  addTask(newTask);
  saveData();
  renderTasks();
  taskCount();
}
/*========================= adding task =======================*/
function addTask(newTask) {
  taskArray.push({
    id: Date.now(),
    text: newTask,
  });
}

/*================== adding to finished list =================*/
function addFinishTask(id) {
  const task = taskArray.find((t) => t.id === id);
  if (!task) return;
  finishedArray.push(task);
  taskArray = taskArray.filter((t) => t.id !== id);
  renderTasks();
  renderFinishedTasks();
  saveData();
  taskCount();
}
/*------------------ remove element form taskArray-----------------*/
function removeTask(id, listToken) {
  if (listToken === "pendingTask") {
    taskArray = taskArray.filter((task) => task.id !== id);
    renderTasks();
  }
  if (listToken === "finished") {
    finishedArray = finishedArray.filter(
      (task) => task.id !== id,
    );
    renderFinishedTasks();
  }
  saveData();
  taskCount();
}
/*================== rest all =================*/
function resetAll() {
  if (
    taskArray.length === 0 &&
    finishedArray.length === 0
  ) {
    alert("No tasks to reset");
    return;
  }
  localStorage.removeItem("task");
  localStorage.removeItem("finished");
  taskArray = [];
  finishedArray = [];
  renderTasks();
  renderFinishedTasks();
  taskCount();
}

/* ================= UI RENDER FUNCTIONS ================= */
/*================== display incompleted =================*/

function renderTasks() {
  taskList.innerHTML = "";
  if (taskArray.length === 0) {
    activeSection.classList.add("visibility");
    return;
  } else activeSection.classList.remove("visibility");

  taskArray.forEach((item) => {
    let container = document.createElement("div");
    container.className = "task-item";

    let newPara = document.createElement("p");
    newPara.className = "task-text";
    newPara.textContent = item.text;

    let btnGroup = document.createElement("div");
    btnGroup.className = "btn-group";

    let finishBtn = document.createElement("button");
    finishBtn.className = "action-btn finish-btn";
    finishBtn.textContent = "Completed";

    let removeBtn = document.createElement("button");
    removeBtn.className = "action-btn remove-btn";
    removeBtn.textContent = "Discard";

    btnGroup.appendChild(finishBtn);
    btnGroup.appendChild(removeBtn);

    container.appendChild(newPara);
    container.appendChild(btnGroup);
    taskList.appendChild(container);

    finishBtn.addEventListener("click", () =>
      addFinishTask(item.id),
    );

    removeBtn.addEventListener("click", () =>
      removeTask(item.id, "pendingTask"),
    );
  });
}

/*------------------ display finished task -----------------*/
function renderFinishedTasks() {
  if (finishedArray.length === 0) {
    finishedSection.classList.add("visibility");
    return;
  } else finishedSection.classList.remove("visibility");

  finishtaskList.innerHTML = "";

  finishedArray.forEach((item) => {
    let container = document.createElement("div");
    container.className = "task-item finished-item";

    let newPara = document.createElement("p");
    newPara.className = "task-text";
    newPara.textContent = item.text;

    let removeBtn = document.createElement("button");
    removeBtn.className = "action-btn remove-btn";
    removeBtn.textContent = "Discard";

    container.appendChild(newPara);
    container.appendChild(removeBtn);
    finishtaskList.appendChild(container);

    removeBtn.addEventListener("click", () =>
      removeTask(item.id, "finished"),
    );
  });
}
/*================== count of tasks =================*/
function taskCount() {
  let activeSize = taskArray.length;
  let finishedSize = finishedArray.length;
  let totalSize = activeSize + finishedSize;

  totalCount.innerText = `Task added: ${totalSize}`;
  activeCount.innerText = activeSize
    ? `Pending: ${activeSize}`
    : "";
  finishedCount.innerText = finishedSize
    ? `Completed: ${finishedSize}`
    : "";
}

/* ================= getting value ================= */
function getInput() {
  return taskInput.value;
}
/*================== validation =================*/

function validateInput(newTask) {
  if (!/^(?!\d+$)\s*\S.*$/.test(newTask.trim())) {
    alert(
      "Invalid input: Please enter a task with letters.",
    );
    return false;
  }
  return true;
}

/* ================= STORAGE ================= */
function saveData() {
  localStorage.setItem("task", JSON.stringify(taskArray));
  localStorage.setItem(
    "finished",
    JSON.stringify(finishedArray),
  );
}
/*================== retrive stored data =================*/

function loadData() {
  const task = localStorage.getItem("task");
  const finished = localStorage.getItem("finished");

  try {
    if (task && task !== "undefined") {
      taskArray = JSON.parse(task);
    }
    if (finished && finished !== "undefined") {
      finishedArray = JSON.parse(finished);
    }
  } catch (error) {
    console.error("Error parsing storage data:", error);
    taskArray = [];
    finishedArray = [];
  }
}
