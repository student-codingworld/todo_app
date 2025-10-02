document.addEventListener('DOMContentLoaded', () => {
    const themeSwitcher = document.querySelector('.theme-switcher');
    const addTaskBtn = document.querySelector('.add-task-btn');
    const addTaskForm = document.querySelector('.add-task-form');
    const addBtn = document.getElementById('add-btn');
    const newTaskInput = document.getElementById('new-task-input');
    const taskList = document.getElementById('task-list');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchBar = document.getElementById('search-bar');
    const deleteModal = document.querySelector('.delete-modal');
    const confirmDeleteBtn = document.getElementById('confirm-delete');
    const cancelDeleteBtn = document.getElementById('cancel-delete');
    const toast = document.querySelector('.toast');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let theme = localStorage.getItem('theme') || 'light';
    let taskToDelete = null;

    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const setTheme = (newTheme) => {
        theme = newTheme;
        localStorage.setItem('theme', theme);
        document.body.className = theme === 'dark' ? 'dark-mode' : '';
    };

    const showToast = (message) => {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    };

    const renderTasks = (filter = 'all', keyword = '') => {
        taskList.innerHTML = '';
        let filteredTasks = tasks;

        if (filter === 'pending') {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if (filter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        }

        if (keyword) {
            filteredTasks = filteredTasks.filter(task => task.text.toLowerCase().includes(keyword.toLowerCase()));
        }

        filteredTasks.forEach(task => {
            const taskItem = document.createElement('li');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.innerHTML = `
                <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
                <span class="task-text">${task.text}</span>
                <div class="task-actions">
                    <button data-id="${task.id}" class="edit-btn">Edit</button>
                    <button data-id="${task.id}" class="delete-btn">Delete</button>
                </div>
            `;
            taskList.appendChild(taskItem);
        });
    };

    const addTask = (text) => {
        if (text.trim() === '') return;
        const newTask = {
            id: Date.now(),
            text,
            completed: false
        };
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        showToast('Task added successfully!');
    };

    const deleteTask = (id) => {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
        showToast('Task deleted successfully!');
    };

    const toggleTaskCompletion = (id) => {
        const task = tasks.find(task => task.id === id);
        if (task) {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        }
    };

    const editTask = (id, newText) => {
        const task = tasks.find(task => task.id === id);
        if (task && newText.trim() !== '') {
            task.text = newText.trim();
            saveTasks();
            renderTasks();
            showToast('Task updated successfully!');
        }
    };

    themeSwitcher.addEventListener('click', () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    });

    addTaskBtn.addEventListener('click', () => {
        addTaskForm.style.display = addTaskForm.style.display === 'block' ? 'none' : 'block';
    });

    addBtn.addEventListener('click', () => {
        addTask(newTaskInput.value);
        newTaskInput.value = '';
        addTaskForm.style.display = 'none';
    });

    taskList.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        if (e.target.matches('.delete-btn')) {
            taskToDelete = id;
            deleteModal.style.display = 'flex';
        } else if (e.target.matches('.edit-btn')) {
            const task = tasks.find(task => task.id === id);
            if (task) {
                const newText = prompt('Edit task:', task.text);
                if (newText !== null) {
                    editTask(id, newText);
                }
            }
        } else if (e.target.matches('input[type="checkbox"]')) {
            toggleTaskCompletion(id);
        }
    });

    confirmDeleteBtn.addEventListener('click', () => {
        if (taskToDelete !== null) {
            deleteTask(taskToDelete);
            taskToDelete = null;
        }
        deleteModal.style.display = 'none';
    });

    cancelDeleteBtn.addEventListener('click', () => {
        taskToDelete = null;
        deleteModal.style.display = 'none';
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTasks(btn.dataset.filter, searchBar.value);
        });
    });

    searchBar.addEventListener('input', () => {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderTasks(activeFilter, searchBar.value);
    });

    // Initial setup
    setTheme(theme);
    renderTasks();
});
