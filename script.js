// ============================================
// TODO APP JAVASCRIPT
// ============================================


// Get HTML elements
const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");

const clearCompleted =
    document.getElementById("clearCompleted");

const filterButtons =
    document.querySelectorAll(".filter");


// Store tasks
let tasks = [];


// Current filter
let currentFilter = "all";


// ============================================
// ADD TASK
// ============================================

function addTask() {

    const taskText = taskInput.value.trim();


    // Don't add an empty task
    if (taskText === "") {

        alert("Please enter a task.");

        return;
    }


    // Create task object
    const task = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    // Add task to array
    tasks.push(task);


    // Clear input
    taskInput.value = "";


    // Save tasks
    saveTasks();


    // Display tasks
    displayTasks();

}


// ============================================
// DISPLAY TASKS
// ============================================

function displayTasks() {

    // Clear current list
    taskList.innerHTML = "";


    // Filter tasks
    let filteredTasks = tasks;


    if (currentFilter === "active") {

        filteredTasks =
            tasks.filter(function(task) {

                return !task.completed;

            });

    }


    if (currentFilter === "completed") {

        filteredTasks =
            tasks.filter(function(task) {

                return task.completed;

            });

    }


    // Show empty message
    if (filteredTasks.length === 0) {

        const emptyMessage =
            document.createElement("li");

        emptyMessage.className =
            "empty-message";

        emptyMessage.textContent =
            "No tasks to display.";

        taskList.appendChild(emptyMessage);

    }


    // Create each task
    filteredTasks.forEach(function(task) {

        const listItem =
            document.createElement("li");

        listItem.className = "task";


        // Add completed class
        if (task.completed) {

            listItem.classList.add("completed");

        }


        // Checkbox
        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className =
            "task-checkbox";

        checkbox.checked =
            task.completed;


        // Checkbox event
        checkbox.addEventListener(
            "change",
            function() {

                toggleTask(task.id);

            }
        );


        // Task text
        const text =
            document.createElement("span");

        text.className =
            "task-text";

        text.textContent =
            task.text;


        // Delete button
        const deleteButton =
            document.createElement("button");

        deleteButton.className =
            "delete-btn";

        deleteButton.textContent =
            "✕";


        // Delete event
        deleteButton.addEventListener(
            "click",
            function() {

                deleteTask(task.id);

            }
        );


        // Add elements
        listItem.appendChild(checkbox);

        listItem.appendChild(text);

        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);

    });


    // Update counter
    updateTaskCount();

}


// ============================================
// COMPLETE TASK
// ============================================

function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });


    saveTasks();

    displayTasks();

}


// ============================================
// DELETE TASK
// ============================================

function deleteTask(id) {

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });


    saveTasks();

    displayTasks();

}


// ============================================
// TASK COUNTER
// ============================================

function updateTaskCount() {

    const remainingTasks =
        tasks.filter(function(task) {

            return !task.completed;

        }).length;


    if (remainingTasks === 1) {

        taskCount.textContent =
            "1 task remaining";

    } else {

        taskCount.textContent =
            remainingTasks + " tasks remaining";

    }

}


// ============================================
// CLEAR COMPLETED
// ============================================

clearCompleted.addEventListener(
    "click",
    function() {

        tasks = tasks.filter(function(task) {

            return !task.completed;

        });


        saveTasks();

        displayTasks();

    }
);


// ============================================
// FILTER BUTTONS
// ============================================

filterButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            // Remove active class
            filterButtons.forEach(function(btn) {

                btn.classList.remove("active");

            });


            // Add active class
            button.classList.add("active");


            // Change filter
            currentFilter =
                button.dataset.filter;


            // Display filtered tasks
            displayTasks();

        }
    );

});


// ============================================
// ADD BUTTON
// ============================================

addTaskBtn.addEventListener(
    "click",
    addTask
);


// ============================================
// PRESS ENTER TO ADD TASK
// ============================================

taskInput.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            addTask();

        }

    }
);


// ============================================
// SAVE TASKS
// ============================================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// ============================================
// LOAD TASKS
// ============================================

function loadTasks() {

    const savedTasks =
        localStorage.getItem("tasks");


    if (savedTasks) {

        tasks =
            JSON.parse(savedTasks);

    }


    displayTasks();

}


// ============================================
// START APPLICATION
// ============================================

loadTasks();