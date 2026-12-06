(() => {
  const key = 'a8-vinculum-appearance';
  const system = matchMedia('(prefers-color-scheme: dark)');
  let saved;
  function read() {
    try { saved = localStorage.getItem(key); } catch { saved = null; }
  }
  function apply() {
    const theme = ['light','dark'].includes(saved) ? saved : (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector('.theme');
    if (button) {
      button.hidden = false;
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }
  read();
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.theme').addEventListener('click', () => {
      saved = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key,saved); } catch { /* the choice lasts for the session */ }
      apply();
    });
    apply();
  });
  system.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { read(); apply(); }
  });
})();
