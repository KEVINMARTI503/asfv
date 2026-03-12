
document.addEventListener("DOMContentLoaded", function() {
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");

    // Cargar tareas guardadas al iniciar
    loadTasks();

    addTaskBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

    taskList.addEventListener("click", function(event) {
        if (event.target.classList.contains("delete-btn")) {
            deleteTask(event.target.closest("li"));
        } else if (event.target.classList.contains("complete-btn")) {
            toggleComplete(event.target.closest("li"));
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === "") {
            alert("Por favor, introduce una tarea.");
            return;
        }

        const listItem = document.createElement("li");
        listItem.innerHTML = `
            <span>${taskText}</span>
            <div class="task-actions">
                <button class="complete-btn">Completar</button>
                <button class="delete-btn">Eliminar</button>
            </div>
        `;
        taskList.appendChild(listItem);
        saveTasks();
        taskInput.value = "";
    }

    function deleteTask(taskElement) {
        taskElement.remove();
        saveTasks();
    }

    function toggleComplete(taskElement) {
        taskElement.classList.toggle("completed");
        saveTasks();
    }

    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll("li").forEach(function(item) {
            tasks.push({
                text: item.querySelector("span").textContent,
                completed: item.classList.contains("completed")
            });
        });
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem("tasks"));
        if (tasks) {
            tasks.forEach(function(task) {
                const listItem = document.createElement("li");
                listItem.innerHTML = `
                    <span>${task.text}</span>
                    <div class="task-actions">
                        <button class="complete-btn">Completar</button>
                        <button class="delete-btn">Eliminar</button>
                    </div>
                `;
                if (task.completed) {
                    listItem.classList.add("completed");
                }
                taskList.appendChild(listItem);
            });
        }
    }
});

