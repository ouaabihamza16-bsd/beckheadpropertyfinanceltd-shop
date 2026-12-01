/* Beck Head Property & Finance - mobile menu, smooth scroll, legal dialogs */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Current year in the footer */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Mobile menu */
  var menuButton = document.getElementById('menu-button');
  var mobileMenu = document.getElementById('mobile-menu');
  var iconOpen = document.getElementById('menu-icon-open');
  var iconClose = document.getElementById('menu-icon-close');

  function setMenu(open) {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    if (iconOpen) iconOpen.classList.toggle('hidden', open);
    if (iconClose) iconClose.classList.toggle('hidden', !open);
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });

    var desktop = window.matchMedia('(min-width: 768px)');
    var onBreakpoint = function (e) {
      if (e.matches) setMenu(false);
    };
    if (typeof desktop.addEventListener === 'function') {
      desktop.addEventListener('change', onBreakpoint);
    } else if (typeof desktop.addListener === 'function') {
      desktop.addListener(onBreakpoint);
    }
  }

  /* Smooth scrolling for in-page links */
  var anchors = document.querySelectorAll('a[href^="#"]');
  Array.prototype.forEach.call(anchors, function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      setMenu(false);
      target.scrollIntoView({
        behavior: reduceMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState(null, '', '#' + id);
      }
    });
  });

  /* Privacy and Terms dialogs (Esc closes natively) */
  var lastOpener = null;

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-dialog]'), function (button) {
    button.addEventListener('click', function () {
      var dialog = document.getElementById(button.getAttribute('data-open-dialog'));
      if (!dialog) return;
      lastOpener = button;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      document.body.classList.add('modal-open');
      var closeBtn = dialog.querySelector('[data-close-dialog]');
      if (closeBtn) closeBtn.focus();
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('dialog'), function (dialog) {
    function closeDialog() {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
        onClose();
      }
    }

    function onClose() {
      document.body.classList.remove('modal-open');
      if (lastOpener) {
        lastOpener.focus();
        lastOpener = null;
      }
    }

    dialog.addEventListener('close', onClose);

    /* Click on the backdrop closes the dialog */
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog();
    });

    Array.prototype.forEach.call(dialog.querySelectorAll('[data-close-dialog]'), function (btn) {
      btn.addEventListener('click', closeDialog);
    });
  });
})();
