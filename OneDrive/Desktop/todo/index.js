// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const deleteTaskBtn = document.getElementById("deleteTaskBtn");
  const taskList = document.getElementById("taskList");

  // Add Task
  addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;
    li.className = "list-group-item";

    // Toggle strike-through on click
    li.addEventListener("click", () => {
      li.classList.toggle("strike");
    });

    taskList.appendChild(li);
    taskInput.value = "";
  });

  // Delete Last Task
  deleteTaskBtn.addEventListener("click", () => {
    const lastTask = taskList.lastElementChild;
    if (lastTask) {
      taskList.removeChild(lastTask);
    }
  });
});