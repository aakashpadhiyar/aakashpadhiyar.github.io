'use strict';

const header = document.querySelector('.page-header');
const menuButton = header.querySelector('.menu-toggle');
const navigation = header.querySelector('.site-nav');
const mobileWidth = window.matchMedia('(max-width: 760px)');

function setMenuOpen(open, restoreFocus = false) {
  navigation.toggleAttribute('data-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (restoreFocus) menuButton.focus();
}

menuButton.hidden = false;
header.setAttribute('data-menu-ready', '');

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !mobileWidth.matches) return;

  setMenuOpen(false);
  const destination = document.getElementById(link.hash.slice(1));
  if (destination) {
    destination.setAttribute('tabindex', '-1');
    destination.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false, true);
  }
});

mobileWidth.addEventListener('change', () => setMenuOpen(false));
