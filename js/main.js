// Header: esconde ao rolar para baixo, volta ao rolar para cima
(function () {
  var header = document.getElementById('header');
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y > 140 && y > lastY + 4) {
      header.classList.add('hidden');
    } else if (y < lastY - 4 || y <= 140) {
      header.classList.remove('hidden');
    }
    lastY = y;
  }, { passive: true });
})();
