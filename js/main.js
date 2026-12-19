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

// Formulário de orçamento: monta a mensagem e abre no WhatsApp da empresa
(function () {
  var form = document.getElementById('quote-form');
  if (!form) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = document.getElementById('q-name').value.trim();
    var type = document.getElementById('q-type').value;
    var dateValue = document.getElementById('q-date').value;
    var guests = document.getElementById('q-guests').value.trim();
    var notes = document.getElementById('q-notes').value.trim();
    var error = document.getElementById('quote-error');
    if (!name || !type || !guests) {
      error.hidden = false;
      (!name ? document.getElementById('q-name') : !type ? document.getElementById('q-type') : document.getElementById('q-guests')).focus();
      return;
    }
    error.hidden = true;
    var lines = [
      'Olá! Vim pelo site do Espaço Crystal e quero pedir um orçamento.',
      '',
      'Nome: ' + name,
      'Tipo de evento: ' + type
    ];
    if (dateValue) {
      var parts = dateValue.split('-');
      lines.push('Data prevista: ' + parts[2] + '/' + parts[1] + '/' + parts[0]);
    }
    lines.push('Nº aproximado de convidados: ' + guests);
    if (notes) lines.push('Observações: ' + notes);
    window.open('https://wa.me/5521981717172?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();

// Animações leves ao entrar na tela
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });
})();
