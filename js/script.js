document.addEventListener('DOMContentLoaded', function() {
    
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const filterSelect = document.getElementById('filter-select');
    const deleteAllBtn = document.getElementById('delete-all-btn'); 
    const themeToggleBtn = document.getElementById('theme-toggle');

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggleBtn.innerText = '☀️';
    }

    todoForm.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        const taskText = todoInput.value;
        const taskDate = dateInput.value;

        if (taskText === '' || taskDate === '') {
            alert('Silakan isi tugas dan tanggal!');
            return;
        }

        addTask(taskText, taskDate);

        todoInput.value = '';
        dateInput.value = '';
    });

    function addTask(taskText, taskDate) {
        const todoItem = document.createElement('li');
        todoItem.classList.add('todo-item'); 
        todoItem.dataset.status = 'pending'; 

        const taskTextElement = document.createElement('span');
        taskTextElement.innerText = taskText;

        const taskDateElement = document.createElement('span');
        taskDateElement.innerText = taskDate;
        taskDateElement.classList.add('task-date');

        const taskStatusElement = document.createElement('span');
        taskStatusElement.innerText = 'Belum Selesai';
        taskStatusElement.classList.add('task-status');

        const deleteButton = document.createElement('button');
        deleteButton.innerText = 'Hapus';
        deleteButton.classList.add('btn-delete');
        
        const completeButton = document.createElement('button');
        completeButton.innerText = 'Selesai';
        completeButton.classList.add('btn-complete');

        const actionContainer = document.createElement('div');
        actionContainer.classList.add('action-buttons');
        actionContainer.appendChild(completeButton);
        actionContainer.appendChild(deleteButton);

        todoItem.appendChild(taskTextElement);
        todoItem.appendChild(taskDateElement);
        todoItem.appendChild(taskStatusElement);
        todoItem.appendChild(actionContainer);

        todoList.appendChild(todoItem);
    }

    todoList.addEventListener('click', function(event) {
        
        const clickedElement = event.target;
        
        if (clickedElement.classList.contains('btn-delete')) {
            const todoItem = clickedElement.closest('.todo-item');
            todoItem.remove();
        }

        if (clickedElement.classList.contains('btn-complete')) {
            const todoItem = clickedElement.closest('.todo-item');
            todoItem.classList.toggle('completed');

            const completeButton = clickedElement;
            const taskStatusElement = todoItem.querySelector('.task-status');

            if (todoItem.classList.contains('completed')) {
                todoItem.dataset.status = 'completed';
                completeButton.innerText = 'Batal'; 
                taskStatusElement.innerText = 'Selesai';
            } else {
                todoItem.dataset.status = 'pending';
                completeButton.innerText = 'Selesai';
                taskStatusElement.innerText = 'Belum Selesai';
            }
        }
    });

    filterSelect.addEventListener('change', function(event) {
        const filterValue = event.target.value;
        const todoItems = todoList.querySelectorAll('li.todo-item');

        todoItems.forEach(function(item) {
            switch (filterValue) {
                case 'all':
                    item.style.display = 'flex';
                    break;
                case 'completed':
                    if (item.dataset.status === 'completed') {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                    break;
                case 'pending':
                    if (item.dataset.status === 'pending') {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                    break;
            }
        });
    });

    deleteAllBtn.addEventListener('click', function() {
        const isConfirmed = confirm('Apakah Anda yakin ingin menghapus SEMUA tugas?');
        if (isConfirmed) {
            todoList.innerHTML = '';
        }
    });

    themeToggleBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            themeToggleBtn.innerText = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggleBtn.innerText = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });

});