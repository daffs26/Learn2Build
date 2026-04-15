/* ============================================================
   LEARN2BUILD — theme.js
   Dark / Light mode toggle (shared across all pages)
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'l2b-theme';
  const DARK  = 'dark';
  const LIGHT = 'light';

  /* ── Apply saved theme immediately (before DOMContentLoaded)
        to prevent flash of wrong theme ── */
  const saved = localStorage.getItem(STORAGE_KEY) || DARK;
  document.documentElement.setAttribute('data-theme', saved);

  /* ── Called after DOM is ready ── */
  function initTheme() {
    updateAllToggleButtons(saved);
  }

  /* ── Toggle between dark ↔ light ── */
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || DARK;
    const next    = current === DARK ? LIGHT : DARK;
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEY, next);
    updateAllToggleButtons(next);
  }

  /* ── Update icon & title on all toggle buttons ── */
  function updateAllToggleButtons(theme) {
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      if (theme === DARK) {
        btn.innerHTML  = '☀️';
        btn.title      = 'Switch to Light Mode';
        btn.setAttribute('aria-label', 'Switch to Light Mode');
      } else {
        btn.innerHTML  = '🌙';
        btn.title      = 'Switch to Dark Mode';
        btn.setAttribute('aria-label', 'Switch to Dark Mode');
      }
    });
  }

  /* ── Expose globally ── */
  window.toggleTheme = toggleTheme;

  document.addEventListener('DOMContentLoaded', initTheme);
})();
