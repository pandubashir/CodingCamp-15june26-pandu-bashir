/**
 * greeting.js
 * Real-time clock, date, and greeting based on time of day.
 * Also handles custom name modal.
 */

const Greeting = (() => {
  const elGreeting = document.getElementById('greeting');
  const elClock    = document.getElementById('clock');
  const elDate     = document.getElementById('date');

  const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const MONTHS = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December',
  ];

  function getGreetingText(hour) {
    if (hour >= 5  && hour < 11) return 'Good Morning';
    if (hour >= 11 && hour < 15) return 'Good Afternoon';
    if (hour >= 15 && hour < 19) return 'Good Evening';
    return 'Good Night';
  }

  function getGreetingEmoji(hour) {
    if (hour >= 5  && hour < 11) return '☀️';
    if (hour >= 11 && hour < 15) return '🌤️';
    if (hour >= 15 && hour < 19) return '🌅';
    return '🌙';
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function tick() {
    const now  = new Date();
    const hour = now.getHours();
    const name = Storage.getSettings().name;

    // Clock — update the <time> element inside <p.clock>
    const timeEl = elClock.querySelector('time') || elClock;
    timeEl.textContent = `${pad(hour)}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    // Date
    const dayName   = DAYS[now.getDay()];
    const monthName = MONTHS[now.getMonth()];
    elDate.textContent = `${dayName}, ${now.getDate()} ${monthName} ${now.getFullYear()}`;

    // Greeting
    const greetText = getGreetingText(hour);
    const emoji     = getGreetingEmoji(hour);
    const namePart  = name ? `, ${name}` : '';
    elGreeting.textContent = `${greetText}${namePart}! ${emoji}`;
  }

  function init() {
    tick();
    setInterval(tick, 1000);
    _initNameModal();
  }

  // ── Custom Name Modal ─────────────────────────────────────
  function _initNameModal() {
    const modal       = document.getElementById('nameModal');
    const nameInput   = document.getElementById('nameInput');
    const btnEdit     = document.getElementById('btnEditName');
    const btnSave     = document.getElementById('btnNameSave');
    const btnCancel   = document.getElementById('btnNameCancel');

    btnEdit.addEventListener('click', () => {
      nameInput.value = Storage.getSettings().name || '';
      modal.hidden = false;
      nameInput.focus();
    });

    btnSave.addEventListener('click', saveName);

    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveName();
      if (e.key === 'Escape') closeModal();
    });

    btnCancel.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    function saveName() {
      const trimmed = nameInput.value.trim();
      Storage.updateSetting('name', trimmed);
      closeModal();
      tick();
      Toast.show(trimmed ? `Hey, ${trimmed}! 👋` : 'Name removed.', 'success');
    }

    function closeModal() {
      modal.hidden = true;
    }
  }

  return { init };
})();
