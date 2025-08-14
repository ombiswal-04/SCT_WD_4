const taskText = document.querySelector('#taskText');
const taskTime = document.querySelector('#taskTime');
const createTask = document.querySelector('#createTask');
const taskContainer = document.querySelector('#taskContainer');

function makeTaskItem(title, time) {
    const item = document.createElement('li');
    const info = document.createElement('div');
    info.classList.add('task-info');
    info.innerHTML = `<b>${title}</b><small>${time || ''}</small>`;

    const actions = document.createElement('div');
    actions.classList.add('task-actions');

    const doneBtn = document.createElement('button');
    doneBtn.textContent = 'Done';
    doneBtn.className = 'btn-done';
    doneBtn.addEventListener('click', () => item.classList.toggle('is-done'));

    const modifyBtn = document.createElement('button');
    modifyBtn.textContent = 'Edit';
    modifyBtn.className = 'btn-edit';
    modifyBtn.addEventListener('click', () => {
        taskText.value = title;
        taskTime.value = time;
        item.remove();
    });

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'btn-remove';
    removeBtn.addEventListener('click', () => item.remove());

    actions.append(doneBtn, modifyBtn, removeBtn);
    item.append(info, actions);
    taskContainer.appendChild(item);
}

createTask.addEventListener('click', () => {
    const title = taskText.value.trim();
    const time = taskTime.value;
    if (!title) return;
    makeTaskItem(title, time);
    taskText.value = '';
    taskTime.value = '';
});
