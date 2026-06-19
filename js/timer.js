/**
 * timer.js — Focus Timer with SVG ring progress, custom duration.
 */
const Timer = (() => {
  const elDisplay     = document.getElementById('timerDisplay');
  const elRing        = document.getElementById('timerRingProgress');
  const elCard        = elDisplay.closest('.timer-card');
  const btnStart      = document.getElementById('btnTimerStart');
  const btnReset      = document.getElementById('btnTimerReset');
  const inputDuration = document.getElementById('timerDuration');

  const CIRCUMFERENCE = 339.3; // 2 * π * 54
  let totalSeconds = 25 * 60;
  let remaining    = totalSeconds;
  let intervalId   = null;
  let isRunning    = false;
  const originalTitle = document.title;

  function pad(n) { return String(n).padStart(2, '0'); }
  function fmt(s)  { return `${pad(Math.floor(s/60))}:${pad(s%60)}`; }

  function updateDisplay() {
    elDisplay.textContent = fmt(remaining);
    // SVG ring
    const pct    = totalSeconds > 0 ? remaining / totalSeconds : 1;
    const offset = CIRCUMFERENCE * (1 - pct);
    elRing.style.strokeDashoffset = offset;
    // Tab title
    if (isRunning) document.title = `🍅 ${fmt(remaining)} — Focus!`;
  }

  function setStartBtn(running) {
    const icon  = btnStart.querySelector('[data-lucide]');
    const label = document.getElementById('timerStartLabel');
    if (running) {
      icon.setAttribute('data-lucide', 'pause');
      label.textContent = 'Pause';
      elDisplay.classList.add('is-running');
    } else {
      icon.setAttribute('data-lucide', 'play');
      label.textContent = remaining < totalSeconds ? 'Resume' : 'Start';
      elDisplay.classList.remove('is-running');
    }
    lucide.createIcons({ nodes: [icon] });
  }

  function start() {
    if (isRunning) {
      clearInterval(intervalId); intervalId = null; isRunning = false;
      setStartBtn(false);
      document.title = originalTitle;
      return;
    }
    if (remaining === totalSeconds) {
      const mins = parseInt(inputDuration.value, 10);
      if (!mins || mins < 1 || mins > 120) {
        Toast.show('Duration must be between 1–120 minutes.', 'error'); return;
      }
      totalSeconds = mins * 60; remaining = totalSeconds; updateDisplay();
    }
    isRunning = true;
    inputDuration.disabled = true;
    setStartBtn(true);
    intervalId = setInterval(() => {
      remaining--;
      updateDisplay();
      if (remaining <= 0) finish();
    }, 1000);
  }

  function reset() {
    clearInterval(intervalId); intervalId = null; isRunning = false;
    const mins = parseInt(inputDuration.value, 10) || 25;
    totalSeconds = mins * 60; remaining = totalSeconds;
    inputDuration.disabled = false;
    elCard.classList.remove('is-finished');
    document.title = originalTitle;
    setStartBtn(false);
    updateDisplay();
  }

  function finish() {
    clearInterval(intervalId); intervalId = null; isRunning = false;
    remaining = 0; updateDisplay();
    inputDuration.disabled = false;
    elCard.classList.add('is-finished');
    document.title = '✅ Session done! — Life Dashboard';
    setStartBtn(false);
    if (Notification.permission === 'granted') {
      new Notification('🍅 Focus Session Done!', { body: "Time for a break. You've earned it." });
    } else {
      Toast.show("🍅 Focus session complete! Take a break.", 'success');
    }
    setTimeout(() => { document.title = originalTitle; }, 5000);
  }

  function init() {
    const savedMins = Storage.getSettings().timerMins || 25;
    inputDuration.value = savedMins;
    totalSeconds = savedMins * 60; remaining = totalSeconds;
    updateDisplay();

    btnStart.addEventListener('click', start);
    btnReset.addEventListener('click', reset);

    inputDuration.addEventListener('change', () => {
      const mins = parseInt(inputDuration.value, 10);
      if (mins && mins >= 1 && mins <= 120) {
        Storage.updateSetting('timerMins', mins);
        if (!isRunning) { totalSeconds = mins * 60; remaining = totalSeconds; updateDisplay(); }
      }
    });

    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }

  return { init };
})();
