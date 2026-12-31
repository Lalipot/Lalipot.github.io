/* Responsive navigation: works on every portfolio page. */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav-links');
  if (!toggle || !nav) return;
  const narrow = window.matchMedia('(max-width: 960px)');
  document.documentElement.classList.add('js');

  function setOpen(open, returnFocus = false) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close menu' : 'Menu';
    nav.classList.toggle('open', open);
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    if (narrow.matches) setOpen(false);
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false, true);
    }
  });
  const reset = event => { if (!event.matches) setOpen(false); };
  if (narrow.addEventListener) narrow.addEventListener('change', reset);
  else if (narrow.addListener) narrow.addListener(reset);
})();
