(() => {
  document.querySelectorAll('.tour-controls').forEach(list => {
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    function select(chosen) {
      for (const tab of tabs) {
        const active = tab === chosen;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
        panel.hidden = !active;
      }
    }
    tabs.forEach((tab,index) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', event => {
        let next;
        switch (event.key) {
          case 'ArrowRight': next = (index + 1) % tabs.length; break;
          case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
          case 'Home': next = 0; break;
          case 'End': next = tabs.length - 1; break;
          default: return;
        }
        event.preventDefault();
        select(tabs[next]);
        tabs[next].focus();
      });
    });
    function showLinkedPanel() {
      const tab = tabs.find(item => '#' + item.getAttribute('aria-controls') === location.hash);
      if (!tab) return;
      select(tab);
      document.getElementById(tab.getAttribute('aria-controls')).scrollIntoView();
    }
    select(tabs[0]);
    window.addEventListener('hashchange', showLinkedPanel);
    list.hidden = false;
    showLinkedPanel();
  });
  const projects = document.querySelector('.projects');
  document.addEventListener('click', event => {
    if (!projects.contains(event.target) || event.target.closest('.projects a')) projects.open = false;
  });
  projects.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      projects.open = false;
      projects.querySelector('summary').focus();
    }
  });
  projects.addEventListener('focusout', event => {
    if (event.relatedTarget && !projects.contains(event.relatedTarget)) projects.open = false;
  });
  const viewer = document.querySelector('.viewer');
  if (typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('.view-image');
  const title = viewer.querySelector('#view-title');
  const close = viewer.querySelector('.close-view');
  let opener;
  document.querySelectorAll('a[data-view]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      image.src = link.href;
      image.alt = link.dataset.alt || link.querySelector('img').alt;
      title.textContent = link.dataset.caption;
      viewer.querySelector('.original').href = link.href;
      viewer.showModal();
      close.focus();
    });
  });
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) {
      const rect = viewer.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
    }
  });
  viewer.addEventListener('close', () => opener?.focus());
})();
