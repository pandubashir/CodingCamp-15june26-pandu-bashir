/**
 * storage.js
 * Semua operasi LocalStorage terpusat di sini.
 */

const KEYS = {
  TASKS:    'lifeDashboard_tasks',
  LINKS:    'lifeDashboard_links',
  SETTINGS: 'lifeDashboard_settings',
};

const Storage = {
  // ── Generic ──────────────────────────────────────────────
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  // ── Tasks ─────────────────────────────────────────────────
  getTasks()       { return this.get(KEYS.TASKS, []); },
  saveTasks(tasks) { this.set(KEYS.TASKS, tasks); },

  // ── Links ─────────────────────────────────────────────────
  getLinks()       { return this.get(KEYS.LINKS, []); },
  saveLinks(links) { this.set(KEYS.LINKS, links); },

  // ── Settings ──────────────────────────────────────────────
  getSettings() {
    return this.get(KEYS.SETTINGS, {
      name:       '',
      theme:      'light',
      timerMins:  25,
    });
  },

  saveSettings(settings) {
    this.set(KEYS.SETTINGS, settings);
  },

  updateSetting(key, value) {
    const settings = this.getSettings();
    settings[key] = value;
    this.saveSettings(settings);
  },

  // ── Availability check ────────────────────────────────────
  isAvailable() {
    try {
      const test = '__ls_test__';
      localStorage.setItem(test, '1');
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  },
};
