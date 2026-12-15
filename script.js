const header = document.querySelector('.site-header');
const disclosure = header?.querySelector('.nav-disclosure');
const menuToggle = disclosure?.querySelector('.menu-toggle');
const navigation = disclosure?.querySelector('#main-nav');
const firstNavLink = navigation?.querySelector('a[href]');

if (header && disclosure && menuToggle && navigation && firstNavLink) {
  const desktopViewport = window.matchMedia('(width > 900px)');
  const hasDesktopNav = CSS.supports('selector(::details-content)');

  function isDesktopNav() {
    return hasDesktopNav && desktopViewport.matches;
  }

  function closeMenu() {
    if (navigation.contains(document.activeElement)) {
      menuToggle.focus({ preventScroll: true });
    }

    disclosure.open = false;
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !isDesktopNav() && disclosure.open) {
      closeMenu();

      if (event.target === menuToggle || navigation.contains(event.target)) {
        event.preventDefault();
      }
    }
  });

  document.addEventListener('focusin', (event) => {
    if (!isDesktopNav() && disclosure.open && !header.contains(event.target)) {
      closeMenu();
    }
  });

  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a');

    if (!link || isDesktopNav() || !disclosure.open) {
      return;
    }

    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    const target = document.getElementById(link.hash.slice(1));

    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }

    closeMenu();
  });

  if (hasDesktopNav) {
    function openDesktopNav() {
      // Keep links rendered when the CSS switches back to the compact menu.
      disclosure.open = true;

      if (document.activeElement === menuToggle) {
        firstNavLink.focus({ preventScroll: true });
      }
    }

    if (desktopViewport.matches) {
      openDesktopNav();
    }

    disclosure.dataset.enhanced = '';

    desktopViewport.addEventListener('change', (event) => {
      if (event.matches) {
        openDesktopNav();
      } else {
        closeMenu();
      }
    });
  }
}
