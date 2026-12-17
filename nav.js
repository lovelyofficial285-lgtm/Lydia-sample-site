(function () {
  /* ---------- Desktop dropdown ---------- */
  var dropdown = document.querySelector('.nav-dropdown');
  if (dropdown) {
    var toggle = dropdown.querySelector('.dropdown-toggle');
    var closeTimer;

    function openMenu() {
      clearTimeout(closeTimer);
      dropdown.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    }
    function closeMenu() {
      dropdown.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    function closeSoon() {
      closeTimer = setTimeout(closeMenu, 150);
    }

    dropdown.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') openMenu();
    });
    dropdown.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') closeSoon();
    });
    toggle.addEventListener('click', function () {
      dropdown.classList.contains('open') ? closeMenu() : openMenu();
    });
    dropdown.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); toggle.focus(); }
    });
    dropdown.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !dropdown.contains(e.relatedTarget)) closeMenu();
    });
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) closeMenu();
    });
  }

  /* ---------- Mobile accordion ---------- */
  var mToggle = document.querySelector('.mobile-dropdown-toggle');
  var mMenu = document.getElementById('mobile-locations');
  if (mToggle && mMenu) {
    mToggle.addEventListener('click', function () {
      var open = mToggle.getAttribute('aria-expanded') === 'true';
      mToggle.setAttribute('aria-expanded', String(!open));
      mMenu.hidden = open;
    });
  }
})();