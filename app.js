const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const progressText = document.getElementById("progress-text");
const progressCount = document.getElementById("progress-count");

let tasks = [];

// Add task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return;

  const task = {
    id: Date.now(),
    text,
    completed: false
  };
  tasks.push(task);

  taskInput.value = "";
  renderTasks();
});

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "actions";

    // Done button
    const doneBtn = document.createElement("button");
    doneBtn.innerHTML = "✔";
    doneBtn.className = "done";
    doneBtn.onclick = () => {
      task.completed = !task.completed;
      renderTasks();
    };

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.innerHTML = "✏";
    editBtn.className = "edit";
    editBtn.onclick = () => {
      const newText = prompt("Edit task:", task.text);
      if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        renderTasks();
      }
    };

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.innerHTML = "🗑";
    delBtn.className = "delete";
    delBtn.onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
    };

    actions.appendChild(doneBtn);
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
  });

  updateProgress();
}

// Update progress circle
function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  progressCount.textContent = `${completed}/${total}`;

  if (total === 0) {
    progressText.textContent = "Add your first task!";
  } else if (completed === total) {
    progressText.textContent = "Great job! 🎉";
  } else {
    progressText.textContent = "Keep it Up!";
  }
}
