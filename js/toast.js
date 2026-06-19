/**
 * toast.js
 * Global Toast notification utility.
 * Must be loaded before all other modules.
 */

const Toast = (() => {
  let el        = null;
  let timeoutId = null;

  function _getEl() {
    if (!el) el = document.getElementById('toast');
    return el;
  }

  function show(message, type = 'default', duration = 3000) {
    const toast    = _getEl();
    toast.textContent = message;
    toast.className   = `toast${type !== 'default' ? ` toast--${type}` : ''}`;
    toast.hidden      = false;

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => { toast.hidden = true; }, duration);
  }

  return { show };
})();
