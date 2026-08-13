const add = document.getElementById("btn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

add.onclick = function () {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = task;

    taskList.appendChild(li);

    taskInput.value = "";
};