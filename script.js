
// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const taskInput = document.getElementById("taskInput");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");

const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const allBtn = document.getElementById("allBtn");
const pendingBtn = document.getElementById("pendingBtn");
const completedBtn = document.getElementById("completedBtn");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const sortPriorityBtn = document.getElementById("sortPriorityBtn");


// ==========================================
// 2. LOAD TASKS FROM LOCAL STORAGE
// ==========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";
let sortPriorityEnabled = false;

// Support tasks saved by earlier versions
tasks = tasks.map((task, index) => ({
    id: task.id ?? Date.now() + index,
    text: task.text,
    completed: task.completed ?? false,
    priority: task.priority ?? "Medium",
    dueDate: task.dueDate ?? ""
}));


// ==========================================
// 3. SAVE TASKS
// ==========================================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ==========================================
// 4. ADD NEW TASK
// ==========================================

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        priority: taskPriority.value,
        dueDate: taskDate.value
    };

    tasks.push(newTask);

    taskInput.value = "";
    taskDate.value = "";

    saveTasks();
    displayTasks();
}


// ==========================================
// 5. DISPLAY TASKS
// ==========================================

function displayTasks() {

    taskList.innerHTML = "";

    // Filter tasks
    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });


    // Sort tasks by priority when enabled
    const priorityOrder = {
        High: 1,
        Medium: 2,
        Low: 3
    };

    if (sortPriorityEnabled) {
        filteredTasks.sort((a, b) => {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });
    }


    // Get today's local date
    const today = new Date();

    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");


    // Create task elements
    filteredTasks.forEach(task => {

        const li = document.createElement("li");


        // Overdue task highlighting
        if (
            task.dueDate &&
            task.dueDate < localToday &&
            !task.completed
        ) {
            li.classList.add("overdue");
        }


        // Checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });


        // Task name
        const span = document.createElement("span");

        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }


        // Task details
        const details = document.createElement("div");

        details.classList.add("task-details");


        // Priority label
        const priority = document.createElement("small");

        priority.textContent = task.priority + " Priority";

        priority.classList.add(
            "priority",
            task.priority.toLowerCase()
        );

        details.appendChild(priority);


        // Due date
        if (task.dueDate) {

            const date = document.createElement("small");

            date.textContent = "Due: " + task.dueDate;

            details.appendChild(date);

        }


        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();
            displayTasks();

        });


        // Add elements to task card
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(details);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });


    // ======================================
    // 6. UPDATE TASK COUNTERS
    // ======================================

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    totalTasks.textContent = total;

    pendingTasks.textContent = pending;

    completedTasks.textContent = completed;


    // ======================================
    // 7. UPDATE PROGRESS BAR
    // ======================================

    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressFill.style.width = progress + "%";

    progressText.textContent = progress + "% Completed";

}


// ==========================================
// 8. ADD BUTTON EVENT
// ==========================================

addBtn.addEventListener("click", addTask);


// ==========================================
// 9. ENTER KEY EVENT
// ==========================================

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// ==========================================
// 10. ALL TASKS FILTER
// ==========================================

allBtn.addEventListener("click", function() {

    currentFilter = "all";

    displayTasks();

});


// ==========================================
// 11. PENDING TASKS FILTER
// ==========================================

pendingBtn.addEventListener("click", function() {

    currentFilter = "pending";

    displayTasks();

});


// ==========================================
// 12. COMPLETED TASKS FILTER
// ==========================================

completedBtn.addEventListener("click", function() {

    currentFilter = "completed";

    displayTasks();

});


// ==========================================
// 13. SORT BY PRIORITY
// ==========================================

sortPriorityBtn.addEventListener("click", function() {

    sortPriorityEnabled = !sortPriorityEnabled;

    sortPriorityBtn.textContent = sortPriorityEnabled
        ? "Priority Sorted ✓"
        : "Sort by Priority";

    displayTasks();

});


// ==========================================
// 14. DISPLAY SAVED TASKS ON PAGE LOAD
// ==========================================

saveTasks();

displayTasks();
