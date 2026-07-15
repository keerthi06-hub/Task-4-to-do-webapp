const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask() {

    if (
        taskInput.value === "" ||
        taskDate.value === "" ||
        taskTime.value === ""
    ) {
        alert("Please fill all fields!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <strong>${taskInput.value}</strong><br><br>

        📅 ${taskDate.value}<br>

        🕒 ${taskTime.value}

        <div class="task-buttons">

            <button class="completeBtn">Complete</button>

            <button class="editBtn">Edit</button>

            <button class="deleteBtn">Delete</button>

        </div>
    `;

    // Complete
    li.querySelector(".completeBtn").addEventListener("click", function () {

        li.style.textDecoration = "line-through";
        li.style.color = "gray";

    });

    // Edit
    li.querySelector(".editBtn").addEventListener("click", function () {

        const newTask = prompt(
            "Edit Task",
            li.querySelector("strong").innerText
        );

        if (newTask !== null && newTask.trim() !== "") {

            li.querySelector("strong").innerText = newTask;

        }

    });

    // Delete
    li.querySelector(".deleteBtn").addEventListener("click", function () {

        li.remove();

    });

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}