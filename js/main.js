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

// Lightbox da galeria e das seções de fotos
(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.gallery img, .use-photos img'));
  var box = document.getElementById('lightbox');
  if (!box || !imgs.length) return;
  var lbImg = document.getElementById('lb-img');
  var lbCaption = document.getElementById('lb-caption');
  var idx = 0;
  function show(i) {
    idx = (i + imgs.length) % imgs.length;
    lbImg.src = imgs[idx].src;
    lbImg.alt = imgs[idx].alt;
    if (lbCaption) lbCaption.textContent = imgs[idx].alt + '  ·  ' + (idx + 1) + ' de ' + imgs.length;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function close() { box.hidden = true; document.body.style.overflow = ''; }
  imgs.forEach(function (img, i) { img.addEventListener('click', function () { show(i); }); });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  var touchX = null;
  box.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
