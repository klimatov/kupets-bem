(function () {
  var header = document.querySelector('.header');
  if (!header) return;

  var burger = header.querySelector('.header__burger');
  var nav = header.querySelector('.header__nav');
  var burgerLines = header.querySelectorAll('.header__burger-line');
  var navLinks = header.querySelectorAll('.header__nav .link--nav');

  function setMenuOpen(isOpen) {
    if (nav) {
      nav.classList.toggle('header__nav--open', isOpen);
    }

    if (burgerLines.length === 3) {
      burgerLines[0].classList.toggle('header__burger-line--first-open', isOpen);
      burgerLines[1].classList.toggle('header__burger-line--middle-open', isOpen);
      burgerLines[2].classList.toggle('header__burger-line--last-open', isOpen);
    }

    if (burger) {
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleMenu() {
    var isOpen = !(nav && nav.classList.contains('header__nav--open'));
    setMenuOpen(isOpen);
  }

  if (burger) {
    burger.addEventListener('click', toggleMenu);
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      var targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      var target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
