const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const tabs = [...document.querySelectorAll('.tab')];
const panels = [...document.querySelectorAll('.panel')];
const toast = document.getElementById('toast');
const toastButton = document.getElementById('toastButton');
const drawer = document.getElementById('drawer');
const openDrawer = document.getElementById('openDrawer');

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('kana-theme', theme);
};

const savedTheme = localStorage.getItem('kana-theme');
if (savedTheme) applyTheme(savedTheme);

toggle?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => item.classList.remove('active'));
    panels.forEach((panel) => panel.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    document.querySelector(`[data-panel="${target}"]`)?.classList.add('active');
  });
});

const showToast = () => {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
};

toastButton?.addEventListener('click', showToast);
openDrawer?.addEventListener('click', () => {
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
});

drawer?.addEventListener('click', (event) => {
  if (event.target === drawer) {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }
});
