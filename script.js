const STORAGE_KEY = 'focusthree_tasks_v1';
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const form = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const impactSelect = document.getElementById('impact-select');
const effortSelect = document.getElementById('effort-select');
const addTodayBtn = document.getElementById('add-today-btn');
const addBacklogBtn = document.getElementById('add-backlog-btn');
const limitMessage = document.getElementById('limit-message');
const activeList = document.getElementById('active-list');
const backlogList = document.getElementById('backlog-list');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getActiveTasks() {
  return tasks.filter((task) => task.status === 'active');
}

function addTask(status) {
  const title = taskInput.value.trim();
  if (!title) return;

  if (status === 'active' && getActiveTasks().length >= 3) {
    limitMessage.hidden = false;
    return;
  }

  tasks.push({
    id: Date.now().toString(),
    title,
    impact: impactSelect.value,
    effort: effortSelect.value,
    status,
    completed: false,
  });

  taskInput.value = '';
  limitMessage.hidden = true;
  saveTasks();
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  addTask('active');
});

addBacklogBtn.addEventListener('click', () => {
  addTask('backlog');
});

function toggleComplete(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  render();
}

function moveToActive(id) {
  if (getActiveTasks().length >= 3) {
    limitMessage.hidden = false;
    return;
  }
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, status: 'active' } : task
  );
  limitMessage.hidden = true;
  saveTasks();
  render();
}

function moveToBacklog(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, status: 'backlog', completed: false } : task
  );
  limitMessage.hidden = true;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  limitMessage.hidden = true;
  saveTasks();
  render();
}

function render() {
  const activeTasks = getActiveTasks();
  const backlogTasks = tasks.filter((task) => task.status === 'backlog');
  const completedCount = activeTasks.filter((task) => task.completed).length;

  progressBar.value = completedCount;
  progressText.textContent = `${completedCount} / 3 Completed`;
  addTodayBtn.disabled = activeTasks.length >= 3;

  activeList.innerHTML = '';
  activeTasks.forEach((task) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span style="text-decoration: ${task.completed ? 'line-through' : 'none'};">
        ${task.title}
      </span>
      <span class="badge">${task.impact}</span>
      <span class="badge">${task.effort}</span>
      <button type="button" onclick="toggleComplete('${task.id}')">
        ${task.completed ? 'Undo' : 'Done'}
      </button>
      <button type="button" onclick="moveToBacklog('${task.id}')">Move to Backlog</button>
      <button type="button" onclick="deleteTask('${task.id}')">Delete</button>
    `;
    activeList.appendChild(li);
  });

  backlogList.innerHTML = '';
  backlogTasks.forEach((task) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${task.title}</span>
      <span class="badge">${task.impact}</span>
      <span class="badge">${task.effort}</span>
      <button type="button" onclick="moveToActive('${task.id}')">Move to Today</button>
      <button type="button" onclick="deleteTask('${task.id}')">Delete</button>
    `;
    backlogList.appendChild(li);
  });
}

render();