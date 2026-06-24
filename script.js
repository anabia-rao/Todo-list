let todolist = [];
function addTask() {
  let taskinput = document.getElementById("task-input");
  let newtask = taskinput.value;
  if (newtask === "") {
    alert("Please enter a task.");
    return;
  }
  todolist.push(newtask);
  taskinput.value = "";
  renderTasks();
}
function renderTasks() {
  let deliverybox = document.getElementById("task-list");
  finalHTML = "";
  for (let i = 0; i < todolist.length; i++) {
    finalHTML += `<div class="task-item">
                            <span>${todolist[i]}</span>
                            <button onclick="deleteTask(${i})" style="background-color: red; color: white;">Delete</button>
                            <button onclick="editTask(${i})" style="background-color: blue; color: white;">Edit</button>
                          </div>`;
  }
  deliverybox.innerHTML = finalHTML;
}
function deleteTask(index) {
  todolist.splice(index, 1);
  renderTasks();
}
function editTask(index) {
  let newTask = prompt("Edit the task:", todolist[index]);
  if (newTask !== null && newTask.trim() !== "") {
    todolist[index] = newTask;
    renderTasks();
  }
}
// MINI NOTES
// first we create an empty array called todolist to store the tasks. The addTask function is triggered when the "Add Task" button is clicked. It retrieves the value from the input field, checks if it's not empty, and adds it to the todolist array. The renderTasks function updates the task list displayed on the page by iterating through the todolist array and creating HTML elements for each task, including "Delete" and "Edit" buttons. The deleteTask function removes a task from the todolist array based on its index, while the editTask function allows users to modify an existing task using a prompt dialog.
// editTask function is used to edit a task. It prompts the user to enter a new value for the task at the specified index. If the user provides a valid input, the task is updated in the todolist array, and the task list is re-rendered to reflect the changes.
