const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const prioritySelect = document.getElementById('priority-select');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const itemsLeft = document.getElementById('items-left');
const clearBtn = document.getElementById('clear-completed');
const filterBtns = document.querySelectorAll('.filter-btn');

let todos = JSON.parse(localStorage.getItem('taskflow-todos')) || [];
let currentFilter = 'all';

function save() {
  localStorage.setItem('taskflow-todos', JSON.stringify(todos));
}

function render() {
  list.innerHTML = '';

  let filtered = todos;
  if (currentFilter === 'active') filtered = todos.filter(t => !t.completed);
  if (currentFilter === 'completed') filtered = todos.filter(t => t.completed);

  emptyState.classList.toggle('show', filtered.length === 0);

  filtered.forEach(todo => {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    li.innerHTML = `
      <span class="priority-dot priority-${todo.priority}"></span>
      <div class="checkbox ${todo.completed ? 'checked' : ''}" data-id="${todo.id}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg>
      </div>
      <span class="todo-text">${escapeHtml(todo.text)}</span>
      <button class="delete-btn" data-id="${todo.id}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    `;
    list.appendChild(li);
  });

  const left = todos.filter(t => !t.completed).length;
  itemsLeft.textContent = `${left} ta vazifa qoldi`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.unshift({
    id: Date.now(),
    text,
    completed: false,
    priority: prioritySelect.value
  });

  input.value = '';
  save();
  render();
});

list.addEventListener('click', e => {
  const checkbox = e.target.closest('.checkbox');
  const deleteBtn = e.target.closest('.delete-btn');

  if (checkbox) {
    const id = Number(checkbox.dataset.id);
    todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    save();
    render();
  }

  if (deleteBtn) {
    const id = Number(deleteBtn.dataset.id);
    todos = todos.filter(t => t.id !== id);
    save();
    render();
  }
});

clearBtn.addEventListener('click', () => {
  todos = todos.filter(t => !t.completed);
  save();
  render();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

render();
