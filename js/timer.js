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

  // ── Elegant alarm chime (Web Audio API — no external sound file needed) ──
  let audioCtx        = null;
  let alarmIntervalId = null;
  let alarmRepeats    = 0;
  const MAX_ALARM_REPEATS = 3;

  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    return audioCtx;
  }

  function unlockAudio() {
    // Must be called from within a user gesture (e.g. click) so the
    // browser allows audio playback later when the timer finishes on its own.
    const ctx = getAudioCtx();
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function playChimeNote(ctx, freq, startTime, duration, peakGain) {
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  function playAlarmChime() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    // Soft ascending bell triad — gentle, not jarring
    playChimeNote(ctx, 1046.50, now,        1.1, 0.16); // C6
    playChimeNote(ctx, 1318.51, now + 0.16, 1.1, 0.13); // E6
    playChimeNote(ctx, 1568.00, now + 0.32, 1.4, 0.11); // G6
  }

  function startAlarm() {
    stopAlarm();
    alarmRepeats = 0;
    playAlarmChime();
    alarmRepeats++;
    alarmIntervalId = setInterval(() => {
      if (alarmRepeats >= MAX_ALARM_REPEATS) { stopAlarm(); return; }
      playAlarmChime();
      alarmRepeats++;
    }, 2800);
  }

  function stopAlarm() {
    if (alarmIntervalId) { clearInterval(alarmIntervalId); alarmIntervalId = null; }
  }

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
    unlockAudio();
    if (elCard.classList.contains('is-finished')) {
      elCard.classList.remove('is-finished');
      stopAlarm();
    }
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
    stopAlarm();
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
    startAlarm();
    Toast.show("🔔 Time's up! Focus session complete — take a break.", 'success', 6000);
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('🍅 Focus Session Done!', { body: "Time for a break. You've earned it." });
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