const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const menuLabel = menuButton?.querySelector('.sr-only');

if (header && menuButton && navigation && menuLabel) {
  const mobileViewport = window.matchMedia('(max-width: 900px)');

  function setMenuOpen(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open ? 'Zamknij menu' : 'Otwórz menu';
    navigation.classList.toggle('is-open', open);
  }

  function isMenuOpen() {
    return menuButton.getAttribute('aria-expanded') === 'true';
  }

  menuButton.addEventListener('click', () => {
    setMenuOpen(!isMenuOpen());
  });

  document.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' &&
      mobileViewport.matches &&
      isMenuOpen()
    ) {
      setMenuOpen(false);
      menuButton.focus();
      event.preventDefault();
    }
  });

  document.addEventListener('focusin', (event) => {
    if (
      mobileViewport.matches &&
      isMenuOpen() &&
      !header.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a');

    if (!link || !mobileViewport.matches || !isMenuOpen()) {
      return;
    }

    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = document.getElementById(link.hash.slice(1));

    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }

    setMenuOpen(false);
  });

  mobileViewport.addEventListener('change', (event) => {
    if (
      event.matches &&
      navigation.contains(document.activeElement)
    ) {
      menuButton.focus();
    }

    setMenuOpen(false);
  });

  // Enable the collapsible menu only after initialization.
  setMenuOpen(false);
  header.classList.add('nav-ready');
}
