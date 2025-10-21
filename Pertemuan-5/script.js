document.addEventListener("DOMContentLoaded", function () {
    const addBtn = document.getElementById("addBtn");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const totalTasks = document.getElementById("totalTasks");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const emptyState = document.querySelector(".empty-state");
    
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    // Initialize the app
    function init() {
        renderTasks();
        updateTaskCount();
        checkEmptyState();
    }
    
    // Add new task
    function addTask() {
        const taskText = taskInput.value.trim();
        
        if (taskText === "") {
            showError("Task cannot be empty!");
            return;
        }
        
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date()
        };
        
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskInput.value = "";
        taskInput.focus();
        updateTaskCount();
        checkEmptyState();
    }
    
    // Render tasks based on filter
    function renderTasks(filter = 'all') {
        taskList.innerHTML = "";
        
        let filteredTasks = tasks;
        
        if (filter === 'active') {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if (filter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        }
        
        if (filteredTasks.length === 0) {
            checkEmptyState();
            return;
        }
        
        filteredTasks.forEach(task => {
            const li = document.createElement("li");
            li.dataset.id = task.id;
            
            if (task.completed) {
                li.classList.add("completed");
            }
            
            li.innerHTML = `
                <span class="task-text">${task.text}</span>
                <div class="task-actions">
                    <button class="complete-btn" title="${task.completed ? 'Mark as active' : 'Mark as complete'}">
                        <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
                    </button>
                    <button class="delete-btn" title="Delete task">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            taskList.appendChild(li);
            
            // Add event listeners to the new elements
            const completeBtn = li.querySelector(".complete-btn");
            const deleteBtn = li.querySelector(".delete-btn");
            
            li.addEventListener("click", function(e) {
                // Don't toggle if clicking on buttons
                if (e.target.closest('button')) return;
                toggleTaskCompletion(task.id);
            });
            
            completeBtn.addEventListener("click", function(e) {
                e.stopPropagation();
                toggleTaskCompletion(task.id);
            });
            
            deleteBtn.addEventListener("click", function(e) {
                e.stopPropagation();
                deleteTask(task.id);
            });
        });
        
        checkEmptyState();
    }
    
    // Toggle task completion status
    function toggleTaskCompletion(id) {
        tasks = tasks.map(task => 
            task.id === id ? {...task, completed: !task.completed} : task
        );
        saveTasks();
        renderTasks(getCurrentFilter());
        updateTaskCount();
    }
    
    // Delete task
    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks(getCurrentFilter());
        updateTaskCount();
    }
    
    // Save tasks to localStorage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    // Update task counter
    function updateTaskCount() {
        totalTasks.textContent = tasks.length;
    }
    
    // Check if task list is empty
    function checkEmptyState() {
        const currentFilter = getCurrentFilter();
        let isEmpty = false;
        
        if (currentFilter === 'all') {
            isEmpty = tasks.length === 0;
        } else if (currentFilter === 'active') {
            isEmpty = tasks.filter(task => !task.completed).length === 0;
        } else if (currentFilter === 'completed') {
            isEmpty = tasks.filter(task => task.completed).length === 0;
        }
        
        emptyState.style.display = isEmpty ? 'block' : 'none';
    }
    
    // Get current active filter
    function getCurrentFilter() {
        const activeFilter = document.querySelector('.filter-btn.active');
        return activeFilter ? activeFilter.dataset.filter : 'all';
    }
    
    // Show error message
    function showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #ff4444;
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            box-shadow: 0 3px 10px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideDown 0.3s ease-out;
        `;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => errorDiv.remove(), 300);
        }, 3000);
    }
    
    // Event listeners
    addBtn.addEventListener("click", addTask);
    
    taskInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            addTask();
        }
    });
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            renderTasks(this.dataset.filter);
        });
    });
    
    // Initialize the app
    init();
});