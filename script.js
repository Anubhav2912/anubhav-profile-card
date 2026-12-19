const button = document.getElementById('themeToggle');
const label = document.getElementById('themeLabel');
const icon = document.getElementById('themeIcon');
const storedTheme = localStorage.getItem('profile-card-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  label.textContent = isDark ? 'Light mode' : 'Dark mode';
  icon.textContent = isDark ? '\u2600' : '\u263E';
  document.querySelector('meta[name="theme-color"]').content = isDark ? '#141a20' : '#f1e5e1';
}

setTheme(storedTheme || (prefersDark ? 'dark' : 'light'));
button.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  localStorage.setItem('profile-card-theme', next);
});
