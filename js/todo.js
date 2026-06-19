/**
 * todo.js
 * To-Do List: Add, Edit, Delete, Toggle done, Sort.
 * Prevent duplicate tasks.
 * Confirm before delete.
 */

const Todo = (() => {
  const taskList       = document.getElementById('taskList');
  const taskInput      = document.getElementById('taskInput');
  const btnAdd         = document.getElementById('btnAddTask');
  const sortSelect     = document.getElementById('sortSelect');
  const emptyState     = document.getElementById('taskEmptyState');

  // Edit modal elements
  const editModal      = document.getElementById('editTaskModal');
  const editInput      = document.getElementById('editTaskInput');
  const btnEditSave    = document.getElementById('btnEditTaskSave');
  const btnEditCancel  = document.getElementById('btnEditTaskCancel');

  let tasks      = [];
  let editingId  = null;

  // ── Helpers ───────────────────────────────────────────────
  function generateId() {
    return `task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function isDuplicate(text, excludeId = null) {
    return tasks.some(
      (t) => t.text.trim().toLowerCase() === text.trim().toLowerCase() && t.id !== excludeId
    );
  }

  // ── Visual error feedback on input ───────────────────────
  function shakeInput(inputEl) {
    inputEl.classList.remove('input--error'); // reset jika sudah ada
    // force reflow agar animasi restart
    void inputEl.offsetWidth;
    inputEl.classList.add('input--error');
    inputEl.focus();
    // hapus class setelah animasi selesai
    inputEl.addEventListener('animationend', () => {
      inputEl.classList.remove('input--error');
    }, { once: true });
  }

  function save() {
    Storage.saveTasks(tasks);
  }

  // ── Render ────────────────────────────────────────────────
  function getSortedTasks() {
    const sorted = [...tasks];
    const val = sortSelect.value;

    if (val === 'az')     sorted.sort((a, b) => a.text.localeCompare(b.text));
    if (val === 'za')     sorted.sort((a, b) => b.text.localeCompare(a.text));
    if (val === 'active') sorted.sort((a, b) => a.done - b.done);
    if (val === 'done')   sorted.sort((a, b) => b.done - a.done);
    return sorted;
  }

  function render() {
    taskList.innerHTML = '';
    const sorted = getSortedTasks();

    if (sorted.length === 0) {
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    sorted.forEach((task) => {
      const li = document.createElement('li');
      li.className = `task-item${task.done ? ' is-done' : ''}`;
      li.dataset.id = task.id;

      li.innerHTML = `
        <input type="checkbox" class="task-checkbox"
          aria-label="Mark done: ${_escape(task.text)}" ${task.done ? 'checked' : ''} />
        <span class="task-text">${_escape(task.text)}</span>
        <div class="task-actions">
          <button class="btn-icon" title="Edit" aria-label="Edit: ${_escape(task.text)}">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
          </button>
          <button class="btn-icon danger" title="Delete" aria-label="Delete: ${_escape(task.text)}">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          </button>
        </div>
      `;

      li.querySelector('.task-checkbox').addEventListener('change', () => toggleDone(task.id));
      li.querySelector('.btn-icon:nth-child(1)').addEventListener('click', () => openEditModal(task.id));
      li.querySelector('.btn-icon.danger').addEventListener('click', () => deleteTask(task.id, task.text));

      taskList.appendChild(li);
    });
  }

  function _escape(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) {
      shakeInput(taskInput);
      Toast.show('Task tidak boleh kosong.', 'error');
      return false;
    }
    if (isDuplicate(trimmed)) {
      shakeInput(taskInput);
      Toast.show(`"${trimmed}" sudah ada di daftar task.`, 'error');
      return false;
    }
    tasks.push({ id: generateId(), text: trimmed, done: false, createdAt: Date.now() });
    save(); render(); Toast.show('Task berhasil ditambahkan! ✅', 'success'); return true;
  }

  function toggleDone(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    task.done = !task.done;
    save(); render();
  }

  function deleteTask(id, text) {
    if (!confirm(`Delete task "${text}"?`)) return;
    tasks = tasks.filter((t) => t.id !== id);
    save(); render(); Toast.show('Task deleted.', 'warning');
  }

  // ── Edit Modal ────────────────────────────────────────────
  function openEditModal(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    editingId          = id;
    editInput.value    = task.text;
    editModal.hidden   = false;
    editInput.focus();
    editInput.select();
  }

  function closeEditModal() {
    editModal.hidden = true;
    editingId        = null;
    editInput.value  = '';
  }

  function saveEdit() {
    const trimmed = editInput.value.trim();
    if (!trimmed) {
      shakeInput(editInput);
      Toast.show('Task tidak boleh kosong.', 'error');
      return;
    }
    if (isDuplicate(trimmed, editingId)) {
      shakeInput(editInput);
      Toast.show(`"${trimmed}" sudah ada di daftar task.`, 'error');
      return;
    }
    const task = tasks.find((t) => t.id === editingId);
    if (task) { task.text = trimmed; save(); render(); Toast.show('Task berhasil diperbarui. ✏️', 'success'); }
    closeEditModal();
  }

  // ── Public: fill input from template ─────────────────────
  function fillInput(text) {
    taskInput.value = text;
    taskInput.focus();
  }

  // ── Init ──────────────────────────────────────────────────
  function init() {
    tasks = Storage.getTasks();
    render();

    // Add task
    btnAdd.addEventListener('click', () => {
      if (addTask(taskInput.value)) taskInput.value = '';
    });

    taskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        if (addTask(taskInput.value)) taskInput.value = '';
      }
    });

    // Sort
    sortSelect.addEventListener('change', render);

    // Edit modal
    btnEditSave.addEventListener('click', saveEdit);
    btnEditCancel.addEventListener('click', closeEditModal);
    editInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter')  saveEdit();
      if (e.key === 'Escape') closeEditModal();
    });
    editModal.addEventListener('click', (e) => {
      if (e.target === editModal) closeEditModal();
    });
  }

  return { init, fillInput };
})();
