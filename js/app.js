/**
 * app.js
 * Entry point. Initializes all modules.
 * Handles Dark Mode toggle and LocalStorage availability check.
 */

// ── Dark Mode ─────────────────────────────────────────────────
const DarkMode = (() => {
  const html    = document.documentElement;
  const btnDark = document.getElementById('btnDarkMode');

  function apply(theme) {
    html.setAttribute('data-theme', theme);
    btnDark.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  function toggle() {
    const current  = html.getAttribute('data-theme');
    const next     = current === 'dark' ? 'light' : 'dark';
    apply(next);
    Storage.updateSetting('theme', next);
  }

  function init() {
    const settings = Storage.getSettings();
    // Respect OS preference if no saved preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = settings.theme || (prefersDark ? 'dark' : 'light');
    apply(theme);

    btnDark.addEventListener('click', toggle);
  }

  return { init };
})();

// ── Boot ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Warn if LocalStorage unavailable
  if (!Storage.isAvailable()) {
    Toast.show('⚠️ LocalStorage unavailable. Data will not be saved.', 'warning', 6000);
  }

  // Initialize all modules in order
  DarkMode.init();
  Greeting.init();
  Timer.init();
  Todo.init();
  Links.init();
  Templates.init();

  // Initialize all Lucide icons
  lucide.createIcons();
});
