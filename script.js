'use strict';

// DOM elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Load tasks on page load
window.addEventListener('load', loadTasks);

// Handle form submission
taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const taskText = taskInput.value.trim();
    if (taskText) {
        addTask(taskText);
        taskInput.value = '';
        saveTasks();
    }
});

// Add task to the list
function addTask(text, completed = false) {
    const li = document.createElement('li');
    li.setAttribute('role', 'listitem');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = completed;
    checkbox.setAttribute('aria-label', `Mark task "${text}" as completed`);
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed', checkbox.checked);
        saveTasks();
    });

    const taskTextSpan = document.createElement('span');
    taskTextSpan.classList.add('task-text');
    taskTextSpan.textContent = text;
    taskTextSpan.style.overflow='hidden';

    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.classList.add('edit-input');
    editInput.value = text;
    editInput.style.display = 'none';
    editInput.setAttribute('aria-label', `Edit task "${text}"`);

    const editButton = document.createElement('button');
    editButton.classList.add('edit');
    editButton.textContent = 'Edit';
    editButton.setAttribute('aria-label', `Edit task "${text}"`);
    editButton.addEventListener('click', () => {
        taskTextSpan.style.display = 'none';
        editInput.style.display = 'block';
        editButton.style.display = 'none';
        saveButton.style.display = 'inline-block';
        editInput.focus();
    });

    const saveButton = document.createElement('button');
    saveButton.classList.add('save');
    saveButton.textContent = 'Save';
    saveButton.style.display = 'none';
    saveButton.setAttribute('aria-label', `Save changes to task "${text}"`);
    saveButton.addEventListener('click', () => {
        const newText = editInput.value.trim();
        if (newText) {
            taskTextSpan.textContent = newText;
            editInput.setAttribute('aria-label', `Edit task "${newText}"`);
            checkbox.setAttribute('aria-label', `Mark task "${newText}" as completed`);
            editButton.setAttribute('aria-label', `Edit task "${newText}"`);
            saveButton.setAttribute('aria-label', `Save changes to task "${newText}"`);
            taskTextSpan.style.display = 'block';
            editInput.style.display = 'none';
            editButton.style.display = 'inline-block';
            saveButton.style.display = 'none';
            saveTasks();
        }
    });

    const deleteButton = document.createElement('button');
    deleteButton.classList.add('delete');
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete task "${text}"`);
    deleteButton.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });

    li.append(checkbox, taskTextSpan, editInput, editButton, saveButton, deleteButton);
    if (completed) li.classList.add('completed');
    taskList.appendChild(li);
}

// Save tasks to localStorage
function saveTasks() {
    const tasks = Array.from(taskList.querySelectorAll('li')).map(li => ({
        text: li.querySelector('.task-text').textContent,
        completed: li.classList.contains('completed')
    }));
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => addTask(task.text, task.completed));
}

// Keyboard accessibility
taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        taskForm.dispatchEvent(new Event('submit'));
    }
});