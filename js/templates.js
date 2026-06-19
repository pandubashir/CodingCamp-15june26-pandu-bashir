/**
 * templates.js
 * Quick Add Templates — displayed as chips, always visible.
 * Click a chip → fills the task input → ready to Add.
 */

const Templates = (() => {
  const DATA = {
    study: [
      'Menyelesaikan materi pembelajaran',
      'Belajar skill baru',
      'Review materi belajar',
      'Sesi belajar terjadwal',
      'Mengerjakan latihan soal',
    ],
    workout: ['Lari', 'Renang', 'Gym', 'Olahraga lainnya'],
    project: [
      'Menyelesaikan milestone proyek',
      'Review progres proyek',
      'Implementasi fitur baru',
      'Finalisasi proyek',
      'Menulis dokumentasi',
    ],
    networking: [
      'Meeting dengan klien',
      'Diskusi peluang kolaborasi',
      'Sesi networking profesional',
      'Pertemuan dengan partner proyek',
      'Follow-up kerja sama',
    ],
  };

  const chipsContainer = document.getElementById('templateChips');
  const catButtons     = document.querySelectorAll('.template-cat-btn');
  let activeCategory   = 'study';

  function renderChips(category) {
    chipsContainer.innerHTML = '';
    const items = DATA[category] || [];
    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.className   = 'template-chip';
      btn.textContent = item;
      btn.type        = 'button';
      btn.setAttribute('aria-label', `Use template: ${item}`);
      btn.addEventListener('click', () => {
        Todo.fillInput(item);
      });
      chipsContainer.appendChild(btn);
    });
  }

  function init() {
    renderChips(activeCategory);

    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        catButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        activeCategory = btn.dataset.category;
        renderChips(activeCategory);
      });
    });
  }

  return { init };
})();
