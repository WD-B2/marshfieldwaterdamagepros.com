(function () {
  var toggle = document.getElementById('mob-toggle');
  var drawer = document.getElementById('mob-drawer');
  var closeBtn = document.getElementById('mob-close');
  if (!toggle || !drawer) return;
  function open() { drawer.classList.add('open'); toggle.setAttribute('aria-expanded', 'true'); }
  function close() { drawer.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', function () { if (window.innerWidth > 768) close(); });
  var groups = drawer.querySelectorAll('.mob-group > button');
  for (var i = 0; i < groups.length; i++) {
    groups[i].addEventListener('click', function () {
      var g = this.parentNode;
      var isOpen = g.classList.toggle('open');
      this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
})();
