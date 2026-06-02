/** Minimal nav active state for prototype — not required in Tilda */
document.querySelectorAll('.site-nav__link').forEach((link) => {
  if (link.getAttribute('href') === window.location.pathname.split('/').pop() || 
      (link.getAttribute('href') === 'index.html' && !window.location.pathname.split('/').pop())) {
    link.classList.add('is-active');
  }
});
