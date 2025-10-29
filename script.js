// CONTACT FORM VALIDATION
const form = document.getElementById('contactForm');

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert('Please fill out all fields before submitting.');
            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
            alert('Please enter a valid email address.');
            return;
        }

        alert('Thank you for contacting us, ' + name + '!');
        form.reset();
    });
}

// IMAGE GALLERY
const imageUpload = document.getElementById('imageUpload');
const imageGallery = document.getElementById('imageGallery');

if (imageUpload && imageGallery) {
    imageUpload.addEventListener('change', function (e) {
        const files = e.target.files;
        if (files.length) {
            for (let file of files) {
                const reader = new FileReader();
                reader.onload = function (event) {
                    const img = document.createElement('img');
                    img.src = event.target.result;
                    img.alt = 'Uploaded Image';
                    imageGallery.appendChild(img);
                };
                reader.readAsDataURL(file);
            }
        }
    });
}

// TO-DO LIST
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

if (todoForm && todoInput && todoList) {
    todoForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const task = todoInput.value.trim();
        if (!task) {
            alert('Please enter a task.');
            return;
        }

        const li = document.createElement('li');
        li.textContent = task;

        const completeBtn = document.createElement('button');
        completeBtn.textContent = 'Complete';
        completeBtn.addEventListener('click', function () {
            li.classList.toggle('completed');
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function () {
            todoList.removeChild(li);
        });

        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);

        todoInput.value = '';
    });
}

// TO-DO FILTER BUTTONS
const filterButtons = document.querySelectorAll('#filterButtons button');

if (filterButtons.length > 0 && todoList) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filter = this.dataset.filter;
            const items = [...todoList.children];

            items.forEach(li => {
                if (
                    filter === 'all' ||
                    (filter === 'completed' && li.classList.contains('completed')) ||
                    (filter === 'active' && !li.classList.contains('completed'))
                ) {
                    li.style.display = '';
                } else {
                    li.style.display = 'none';
                }
            });

            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}