const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="taskText">${taskText}</span>
      <button class="deleteBtn">X</button>
    `;

    // Toggle complete on click
    li.querySelector(".taskText").addEventListener("click", () => {
      li.classList.toggle("completed");
    });

    // Delete task
    li.querySelector(".deleteBtn").addEventListener("click", () => {
      li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = "";
  }
});

// Optional: Add task on Enter key
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});