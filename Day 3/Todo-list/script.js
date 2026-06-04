let tasks = JSON.parse(localStorage.getItem("prajwal_tasks")) || [];

function saveTasks() {
    localStorage.setItem("prajwal_tasks", JSON.stringify(tasks));
}

function updateStats() {
    let totalCount = tasks.length;
    let doneCount = tasks.filter(task => task.completed).length;
    
    document.getElementById("totalCount").textContent = totalCount;
    document.getElementById("doneCount").textContent = doneCount;
}

function renderTasks() {
    let taskList = document.getElementById("taskList");
    let emptyState = document.getElementById("emptyState");
    taskList.innerHTML = "";
    
    if(tasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }
    
    for(let i = 0; i < tasks.length; i++) {
        let task = tasks[i];
        
        let li = document.createElement("li");
        li.className = task.completed ? "task-item completed" : "task-item";
        
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.className = "task-checkbox";
        checkbox.onclick = function() {
            tasks[i].completed = !tasks[i].completed;
            saveTasks();
            renderTasks();
            updateStats();
        };
        
        let textSpan = document.createElement("span");
        textSpan.className = "task-text";
        textSpan.textContent = task.text;
        
        let deleteBtn = document.createElement("button");
        deleteBtn.className = "btn-delete";
        deleteBtn.textContent = "×";
        deleteBtn.onclick = function() {
            tasks.splice(i, 1);
            saveTasks();
            renderTasks();
            updateStats();
        };
        
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }
    
    updateStats();
}

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if(taskText === "") {
        return;
    }

    tasks.push({ text: taskText, completed: false });
    saveTasks();
    renderTasks();
    input.value = "";
    input.focus();
}

document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if(e.key === "Enter") {
        addTask();
    }
});

renderTasks();