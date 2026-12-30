// Mobile navigation drawer toggle
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  var header = document.getElementById('siteHeader');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  // Subtle shadow on scroll
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  // Hide notices whose data-expires date (YYYY-MM-DD) has been reached.
  document.querySelectorAll('[data-expires]').forEach(function (el) {
    var expires = new Date(el.getAttribute('data-expires') + 'T00:00:00');
    if (new Date() >= expires) {
      el.style.display = 'none';
    }
  });
})();
